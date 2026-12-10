import { requireAuth } from '#api_util/auth_middleware.js'
import base from '#api_util/base.js'
import db from '#api_util/db.js'

/**
 * 公共名册与学生管理 API
 *
 * 归属平台公共能力层，供 dianming（随机点名）及后续课堂工具共享。
 * 安全边界：所有私有接口均通过 requireAuth 校验 Bearer JWT，
 * 仅从 req.user.userId 读取可信用户身份，所有 SQL 读写均强制绑定 user_id。
 */

const ROSTER_TABLE = 'public.class_rosters'
const STUDENT_TABLE = 'public.roster_students'
const MAX_BATCH_IMPORT = 500

let dbInitialized = false

/**
 * 幂等建表与索引初始化（部署期由 schema_migrations 调用）
 */
export async function ensure_dbInitialized_async() {
	if (dbInitialized) return

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${ROSTER_TABLE} (
			id         VARCHAR(20) PRIMARY KEY,
			user_id    VARCHAR(40) NOT NULL,
			name       VARCHAR(100) NOT NULL,
			sort_order INT NOT NULL DEFAULT 0,
			is_default BOOLEAN NOT NULL DEFAULT FALSE,
			created_at TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai'),
			updated_at TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
		);
	`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${STUDENT_TABLE} (
			id         VARCHAR(20) PRIMARY KEY,
			roster_id  VARCHAR(20) NOT NULL REFERENCES ${ROSTER_TABLE}(id) ON DELETE CASCADE,
			user_id    VARCHAR(40) NOT NULL,
			name       VARCHAR(60) NOT NULL,
			sort_order INT NOT NULL DEFAULT 0,
			enabled    BOOLEAN NOT NULL DEFAULT TRUE,
			created_at TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai'),
			updated_at TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
		);
	`)

	await db.query(`CREATE INDEX IF NOT EXISTS idx_class_rosters_user_sort ON ${ROSTER_TABLE} (user_id, sort_order, created_at)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_roster_students_roster_sort ON ${STUDENT_TABLE} (roster_id, sort_order, id)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_roster_students_user_roster ON ${STUDENT_TABLE} (user_id, roster_id)`)

	dbInitialized = true
}

function normalize_text(value, maxLen = 60) {
	if (typeof value !== 'string') return ''
	return value.trim().slice(0, maxLen)
}

async function find_owned_roster_async(rosterId, userId, client = db) {
	if (!rosterId || typeof rosterId !== 'string') return null
	const { rows } = await client.query(`SELECT id, user_id, name, sort_order, is_default, created_at, updated_at FROM ${ROSTER_TABLE} WHERE id = $1 AND user_id = $2`, [
		rosterId,
		userId,
	])
	return rows[0] || null
}

async function touch_roster_async(rosterId, userId, client = db) {
	await client.query(`UPDATE ${ROSTER_TABLE} SET updated_at = (now() AT TIME ZONE 'Asia/Shanghai') WHERE id = $1 AND user_id = $2`, [rosterId, userId])
}

const actions = { get: {}, post: {} }

/** 获取当前用户的全部名册（含学生数统计） */
actions.get.list = requireAuth(async ({ req }) => {
	const userId = String(req.user.userId)
	const { rows } = await db.query(
		`SELECT
			r.id,
			r.name,
			r.sort_order AS "sortOrder",
			r.is_default AS "isDefault",
			r.created_at AS "createdAt",
			r.updated_at AS "updatedAt",
			COUNT(s.id)::int AS "studentCount",
			COUNT(s.id) FILTER (WHERE s.enabled = TRUE)::int AS "enabledCount"
		FROM ${ROSTER_TABLE} r
		LEFT JOIN ${STUDENT_TABLE} s ON s.roster_id = r.id AND s.user_id = r.user_id
		WHERE r.user_id = $1
		GROUP BY r.id
		ORDER BY r.sort_order ASC, r.created_at ASC`,
		[userId],
	)
	return base.respSuccess({ data: { list: rows } })
})

/** 创建名册 */
actions.post.create = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const name = normalize_text(body?.name, 60)
	if (!name) return base.respFailure({ msg: '名册名称不能为空' })

	const isDefault = Boolean(body?.isDefault)
	const id = base.getId()
	const client = await db.connect()
	try {
		await client.query('BEGIN')
		if (isDefault) {
			await client.query(`UPDATE ${ROSTER_TABLE} SET is_default = FALSE WHERE user_id = $1`, [userId])
		}
		const { rows: maxRows } = await client.query(`SELECT COALESCE(MAX(sort_order), -1)::int AS max_sort FROM ${ROSTER_TABLE} WHERE user_id = $1`, [userId])
		const sortOrder = (maxRows[0]?.max_sort ?? -1) + 1

		const { rows } = await client.query(
			`INSERT INTO ${ROSTER_TABLE} (id, user_id, name, sort_order, is_default, created_at, updated_at)
			 VALUES ($1, $2, $3, $4, $5, (now() AT TIME ZONE 'Asia/Shanghai'), (now() AT TIME ZONE 'Asia/Shanghai'))
			 RETURNING id, name, sort_order AS "sortOrder", is_default AS "isDefault", created_at AS "createdAt", updated_at AS "updatedAt"`,
			[id, userId, name, sortOrder, isDefault],
		)
		await client.query('COMMIT')
		return base.respSuccess({ data: { ...rows[0], studentCount: 0, enabledCount: 0 } })
	} catch {
		await client.query('ROLLBACK').catch(() => {})
		return base.respFailure({ msg: '创建名册失败' })
	} finally {
		client.release()
	}
})

/** 更新名册（名称、排序、默认状态） */
actions.post.update = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const id = typeof body?.id === 'string' ? body.id.trim() : ''
	if (!id) return base.respFailure({ msg: '缺少名册 ID' })

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const owned = await find_owned_roster_async(id, userId, client)
		if (!owned) {
			await client.query('ROLLBACK')
			return base.respFailure({ msg: '名册不存在或无权操作' })
		}

		const nextName = body?.name !== undefined ? normalize_text(body.name, 60) : owned.name
		if (!nextName) {
			await client.query('ROLLBACK')
			return base.respFailure({ msg: '名册名称不能为空' })
		}
		const nextSort = Number.isInteger(body?.sortOrder) ? body.sortOrder : owned.sort_order
		const nextDefault = body?.isDefault !== undefined ? Boolean(body.isDefault) : owned.is_default

		if (nextDefault) {
			await client.query(`UPDATE ${ROSTER_TABLE} SET is_default = FALSE WHERE user_id = $1 AND id <> $2`, [userId, id])
		}

		const { rows } = await client.query(
			`UPDATE ${ROSTER_TABLE}
			 SET name = $1, sort_order = $2, is_default = $3, updated_at = (now() AT TIME ZONE 'Asia/Shanghai')
			 WHERE id = $4 AND user_id = $5
			 RETURNING id, name, sort_order AS "sortOrder", is_default AS "isDefault", created_at AS "createdAt", updated_at AS "updatedAt"`,
			[nextName, nextSort, nextDefault, id, userId],
		)
		await client.query('COMMIT')
		return base.respSuccess({ data: rows[0] })
	} catch {
		await client.query('ROLLBACK').catch(() => {})
		return base.respFailure({ msg: '更新名册失败' })
	} finally {
		client.release()
	}
})

/** 删除名册（级联删除学生） */
actions.post.delete = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const id = typeof body?.id === 'string' ? body.id.trim() : ''
	if (!id) return base.respFailure({ msg: '缺少名册 ID' })

	const { rowCount } = await db.query(`DELETE FROM ${ROSTER_TABLE} WHERE id = $1 AND user_id = $2`, [id, userId])
	if (!rowCount) return base.respFailure({ msg: '名册不存在或无权删除' })
	return base.respSuccess({ data: { id } })
})

/** 获取指定名册下的学生列表 */
actions.get.students = requireAuth(async ({ req, query }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof query?.rosterId === 'string' ? query.rosterId.trim() : ''
	if (!rosterId) return base.respFailure({ msg: '缺少名册 ID' })

	const owned = await find_owned_roster_async(rosterId, userId)
	if (!owned) return base.respFailure({ msg: '名册不存在或无权访问' })

	const { rows } = await db.query(
		`SELECT
			id,
			roster_id AS "rosterId",
			name,
			sort_order AS "sortOrder",
			enabled,
			created_at AS "createdAt",
			updated_at AS "updatedAt"
		FROM ${STUDENT_TABLE}
		WHERE roster_id = $1 AND user_id = $2
		ORDER BY sort_order ASC, id ASC`,
		[rosterId, userId],
	)
	return base.respSuccess({
		data: {
			roster: {
				id: owned.id,
				name: owned.name,
				updatedAt: owned.updated_at,
			},
			list: rows,
		},
	})
})

/** 添加单个学生（允许重名） */
actions.post.studentCreate = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	const name = normalize_text(body?.name, 50)
	if (!rosterId) return base.respFailure({ msg: '缺少名册 ID' })
	if (!name) return base.respFailure({ msg: '学生姓名不能为空' })

	const owned = await find_owned_roster_async(rosterId, userId)
	if (!owned) return base.respFailure({ msg: '名册不存在或无权操作' })

	const { rows: maxRows } = await db.query(`SELECT COALESCE(MAX(sort_order), -1)::int AS max_sort FROM ${STUDENT_TABLE} WHERE roster_id = $1 AND user_id = $2`, [
		rosterId,
		userId,
	])
	const sortOrder = (maxRows[0]?.max_sort ?? -1) + 1
	const id = base.getId()
	const enabled = body?.enabled !== undefined ? Boolean(body.enabled) : true

	const { rows } = await db.query(
		`INSERT INTO ${STUDENT_TABLE} (id, roster_id, user_id, name, sort_order, enabled, created_at, updated_at)
		 VALUES ($1, $2, $3, $4, $5, $6, (now() AT TIME ZONE 'Asia/Shanghai'), (now() AT TIME ZONE 'Asia/Shanghai'))
		 RETURNING id, roster_id AS "rosterId", name, sort_order AS "sortOrder", enabled, created_at AS "createdAt", updated_at AS "updatedAt"`,
		[id, rosterId, userId, name, sortOrder, enabled],
	)
	await touch_roster_async(rosterId, userId)
	return base.respSuccess({ data: rows[0] })
})

/** 更新单个学生（姓名 / 启用状态） */
actions.post.studentUpdate = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const id = typeof body?.id === 'string' ? body.id.trim() : ''
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	if (!id || !rosterId) return base.respFailure({ msg: '缺少学生或名册 ID' })

	const { rows: existing } = await db.query(`SELECT id, name, enabled FROM ${STUDENT_TABLE} WHERE id = $1 AND roster_id = $2 AND user_id = $3`, [
		id,
		rosterId,
		userId,
	])
	if (!existing.length) return base.respFailure({ msg: '学生不存在或无权操作' })

	const nextName = body?.name !== undefined ? normalize_text(body.name, 50) : existing[0].name
	if (!nextName) return base.respFailure({ msg: '学生姓名不能为空' })
	const nextEnabled = body?.enabled !== undefined ? Boolean(body.enabled) : existing[0].enabled

	const { rows } = await db.query(
		`UPDATE ${STUDENT_TABLE}
		 SET name = $1, enabled = $2, updated_at = (now() AT TIME ZONE 'Asia/Shanghai')
		 WHERE id = $3 AND roster_id = $4 AND user_id = $5
		 RETURNING id, roster_id AS "rosterId", name, sort_order AS "sortOrder", enabled, created_at AS "createdAt", updated_at AS "updatedAt"`,
		[nextName, nextEnabled, id, rosterId, userId],
	)
	await touch_roster_async(rosterId, userId)
	return base.respSuccess({ data: rows[0] })
})

/** 删除单个学生 */
actions.post.studentDelete = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const id = typeof body?.id === 'string' ? body.id.trim() : ''
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	if (!id || !rosterId) return base.respFailure({ msg: '缺少学生或名册 ID' })

	const { rowCount } = await db.query(`DELETE FROM ${STUDENT_TABLE} WHERE id = $1 AND roster_id = $2 AND user_id = $3`, [id, rosterId, userId])
	if (!rowCount) return base.respFailure({ msg: '学生不存在或无权删除' })
	await touch_roster_async(rosterId, userId)
	return base.respSuccess({ data: { id } })
})

/** 事务批量导入学生（保留重名） */
actions.post.studentBatchImport = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	const rawNames = Array.isArray(body?.names) ? body.names : []
	if (!rosterId) return base.respFailure({ msg: '缺少名册 ID' })

	const names = rawNames.map(item => normalize_text(String(item ?? ''), 50)).filter(Boolean)
	if (!names.length) return base.respFailure({ msg: '没有可导入的有效学生姓名' })
	if (names.length > MAX_BATCH_IMPORT) return base.respFailure({ msg: `单次最多导入 ${MAX_BATCH_IMPORT} 名学生` })

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const owned = await find_owned_roster_async(rosterId, userId, client)
		if (!owned) {
			await client.query('ROLLBACK')
			return base.respFailure({ msg: '名册不存在或无权操作' })
		}

		const { rows: maxRows } = await client.query(`SELECT COALESCE(MAX(sort_order), -1)::int AS max_sort FROM ${STUDENT_TABLE} WHERE roster_id = $1 AND user_id = $2`, [
			rosterId,
			userId,
		])
		let nextSort = (maxRows[0]?.max_sort ?? -1) + 1

		const inserted = []
		for (const name of names) {
			const id = base.getId()
			const { rows } = await client.query(
				`INSERT INTO ${STUDENT_TABLE} (id, roster_id, user_id, name, sort_order, enabled, created_at, updated_at)
				 VALUES ($1, $2, $3, $4, $5, TRUE, (now() AT TIME ZONE 'Asia/Shanghai'), (now() AT TIME ZONE 'Asia/Shanghai'))
				 RETURNING id, roster_id AS "rosterId", name, sort_order AS "sortOrder", enabled, created_at AS "createdAt", updated_at AS "updatedAt"`,
				[id, rosterId, userId, name, nextSort++],
			)
			inserted.push(rows[0])
		}

		await touch_roster_async(rosterId, userId, client)
		await client.query('COMMIT')
		return base.respSuccess({ data: { count: inserted.length, list: inserted } })
	} catch {
		await client.query('ROLLBACK').catch(() => {})
		return base.respFailure({ msg: '批量导入失败，已全部回滚' })
	} finally {
		client.release()
	}
})

/** 事务批量删除学生 */
actions.post.studentBatchDelete = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	const ids = Array.isArray(body?.ids) ? body.ids.filter(id => typeof id === 'string' && id.trim()) : []
	if (!rosterId || !ids.length) return base.respFailure({ msg: '缺少名册或学生 ID 列表' })

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const owned = await find_owned_roster_async(rosterId, userId, client)
		if (!owned) {
			await client.query('ROLLBACK')
			return base.respFailure({ msg: '名册不存在或无权操作' })
		}

		const { rowCount } = await client.query(`DELETE FROM ${STUDENT_TABLE} WHERE user_id = $1 AND roster_id = $2 AND id = ANY($3::varchar[])`, [
			userId,
			rosterId,
			ids,
		])
		await touch_roster_async(rosterId, userId, client)
		await client.query('COMMIT')
		return base.respSuccess({ data: { deletedCount: rowCount } })
	} catch {
		await client.query('ROLLBACK').catch(() => {})
		return base.respFailure({ msg: '批量删除失败' })
	} finally {
		client.release()
	}
})

/** 批量启用 / 停用学生 */
actions.post.studentBatchToggle = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	const ids = Array.isArray(body?.ids) ? body.ids.filter(id => typeof id === 'string' && id.trim()) : []
	if (!rosterId || !ids.length || typeof body?.enabled !== 'boolean') {
		return base.respFailure({ msg: '参数不完整' })
	}

	const owned = await find_owned_roster_async(rosterId, userId)
	if (!owned) return base.respFailure({ msg: '名册不存在或无权操作' })

	const { rowCount } = await db.query(
		`UPDATE ${STUDENT_TABLE}
		 SET enabled = $1, updated_at = (now() AT TIME ZONE 'Asia/Shanghai')
		 WHERE user_id = $2 AND roster_id = $3 AND id = ANY($4::varchar[])`,
		[body.enabled, userId, rosterId, ids],
	)
	await touch_roster_async(rosterId, userId)
	return base.respSuccess({ data: { updatedCount: rowCount } })
})

/** 事务重排学生顺序 */
actions.post.studentReorder = requireAuth(async ({ req, body }) => {
	const userId = String(req.user.userId)
	const rosterId = typeof body?.rosterId === 'string' ? body.rosterId.trim() : ''
	const orderedIds = Array.isArray(body?.orderedIds) ? body.orderedIds.filter(id => typeof id === 'string' && id.trim()) : []
	if (!rosterId || !orderedIds.length) return base.respFailure({ msg: '缺少名册或排序列表' })

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const owned = await find_owned_roster_async(rosterId, userId, client)
		if (!owned) {
			await client.query('ROLLBACK')
			return base.respFailure({ msg: '名册不存在或无权操作' })
		}

		for (let i = 0; i < orderedIds.length; i++) {
			await client.query(
				`UPDATE ${STUDENT_TABLE}
				 SET sort_order = $1, updated_at = (now() AT TIME ZONE 'Asia/Shanghai')
				 WHERE id = $2 AND roster_id = $3 AND user_id = $4`,
				[i, orderedIds[i], rosterId, userId],
			)
		}
		await touch_roster_async(rosterId, userId, client)
		await client.query('COMMIT')
		return base.respSuccess({ data: { count: orderedIds.length } })
	} catch {
		await client.query('ROLLBACK').catch(() => {})
		return base.respFailure({ msg: '更新排序失败' })
	} finally {
		client.release()
	}
})

export default async (req, resp) => {
	base.req = req
	base.resp = resp
	const { method, action, query, body } = base.getReqInfo()

	try {
		if (actions[method]?.[action]) {
			const handler = actions[method][action]
			return await handler({ req, resp, query, body })
		}
		return base.respFailure({ msg: '请求类型或方法无效' })
	} catch (error) {
		console.error('公共名册模块异常:', error)
		return base.respFailure({ msg: '服务暂时不可用, 请稍后重试' })
	}
}
