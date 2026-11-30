import crypto from 'node:crypto'

import storageProvider from '#api_util/_storage_provider.js'
import base from '#api_util/base.js'
import { decryptPassword, encryptPassword, generateRandomToken, hashToken } from '#api_util/crypto.js'
import db from '#api_util/db.js'
import {
	ISSUE_MAX_ATTACHMENTS,
	ISSUE_MAX_IMAGE_BYTES,
	ISSUE_MAX_IMAGE_EDGE,
	ISSUE_STATUSES,
	ISSUE_UPLOAD_TTL_SECONDS,
	IssuePayloadError,
	assert_status_transition,
	sanitize_id,
} from '#api_util/issue_schema.js'
import { push_notification_ws_async, set_issue_notification_status_async, upsert_notification_async } from '#api_util/notification_store.js'

/**
 * 用户问题 —— 独立业务存储
 *
 * 问题、消息、附件、上传会话、事件历史与 admin_notification 分离。
 * admin_notification 只保存“有新动态”的提醒，metadata 不包含联系方式、完整正文或匿名凭证。
 */

const T_ISSUE = 'user_issue'
const T_MESSAGE = 'user_issue_message'
const T_ATTACHMENT = 'user_issue_attachment'
const T_SESSION = 'user_issue_upload_session'
const T_EVENT = 'user_issue_event'
const T_NOTIFICATION = 'admin_notification'
const NOW_SQL = `(now() AT TIME ZONE 'Asia/Shanghai')`
// 问题附件默认使用独立的私有空间，避免与公开静态资源桶共享访问策略
const ISSUE_BUCKET = process.env.QINIU_ISSUE_BUCKET || 'zengjin-issue'
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

let initialized = false

export async function ensure_issue_db_async() {
	if (initialized) return

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_ISSUE} (
			id                 VARCHAR(24) PRIMARY KEY,
			user_id            VARCHAR(40),
			guest_token_hash   VARCHAR(64),
			type               VARCHAR(20) NOT NULL DEFAULT 'other',
			title              VARCHAR(120) NOT NULL DEFAULT '',
			content            TEXT NOT NULL,
			app_code           VARCHAR(40) NOT NULL DEFAULT 'unknown',
			page_url           TEXT NOT NULL DEFAULT '',
			client_meta        JSONB NOT NULL DEFAULT '{}'::jsonb,
			contact_type       VARCHAR(10) NOT NULL DEFAULT 'none',
			contact_value      TEXT NOT NULL DEFAULT '',
			status             VARCHAR(20) NOT NULL DEFAULT 'pending',
			priority           VARCHAR(10) NOT NULL DEFAULT 'normal',
			handled_by         VARCHAR(40) NOT NULL DEFAULT '',
			handled_at         TIMESTAMP,
			last_message_at    TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			created_at         TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updated_at         TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			CONSTRAINT user_issue_identity_check CHECK (
				(user_id IS NOT NULL AND guest_token_hash IS NULL)
				OR (user_id IS NULL AND guest_token_hash IS NOT NULL)
			)
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_user_time ON ${T_ISSUE} (user_id, created_at DESC)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_app_time ON ${T_ISSUE} (app_code, created_at DESC)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_status_time ON ${T_ISSUE} (status, updated_at DESC)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_type_time ON ${T_ISSUE} (type, created_at DESC)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_MESSAGE} (
			id          VARCHAR(24) PRIMARY KEY,
			issue_id VARCHAR(24) NOT NULL REFERENCES ${T_ISSUE}(id) ON DELETE CASCADE,
			sender_type VARCHAR(10) NOT NULL,
			sender_id   VARCHAR(40) NOT NULL DEFAULT '',
			content     TEXT NOT NULL,
			is_internal BOOLEAN NOT NULL DEFAULT false,
			created_at  TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_message_issue ON ${T_MESSAGE} (issue_id, created_at ASC)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_SESSION} (
			id                 VARCHAR(24) PRIMARY KEY,
			user_id            VARCHAR(40),
			guest_token_hash   VARCHAR(64),
			upload_token_hash  VARCHAR(64) NOT NULL,
			storage_key        VARCHAR(500) NOT NULL,
			expected_count     INTEGER NOT NULL DEFAULT 1,
			uploaded_count     INTEGER NOT NULL DEFAULT 0,
			status             VARCHAR(20) NOT NULL DEFAULT 'pending',
			expires_at         TIMESTAMP NOT NULL,
			created_at         TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_upload_expires ON ${T_SESSION} (expires_at)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_upload_owner ON ${T_SESSION} (user_id, guest_token_hash)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_ATTACHMENT} (
			id                VARCHAR(24) PRIMARY KEY,
			issue_id       VARCHAR(24) REFERENCES ${T_ISSUE}(id) ON DELETE CASCADE,
			upload_session_id VARCHAR(24) NOT NULL REFERENCES ${T_SESSION}(id) ON DELETE CASCADE,
			storage_key       VARCHAR(500) NOT NULL,
			original_name     VARCHAR(255) NOT NULL DEFAULT '',
			mime_type         VARCHAR(100) NOT NULL DEFAULT '',
			file_size         INTEGER NOT NULL DEFAULT 0,
			width             INTEGER,
			height            INTEGER,
			status            VARCHAR(20) NOT NULL DEFAULT 'pending',
			created_at        TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_attachment_issue ON ${T_ATTACHMENT} (issue_id)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_attachment_session ON ${T_ATTACHMENT} (upload_session_id)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_EVENT} (
			id          VARCHAR(24) PRIMARY KEY,
			issue_id VARCHAR(24) NOT NULL REFERENCES ${T_ISSUE}(id) ON DELETE CASCADE,
			actor_type  VARCHAR(10) NOT NULL DEFAULT '',
			actor_id    VARCHAR(40) NOT NULL DEFAULT '',
			event_type  VARCHAR(40) NOT NULL,
			old_value   TEXT NOT NULL DEFAULT '',
			new_value   TEXT NOT NULL DEFAULT '',
			description TEXT NOT NULL DEFAULT '',
			created_at  TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_user_issue_event_issue ON ${T_EVENT} (issue_id, created_at ASC)`)

	// 通知表增加问题关联；只做增量可空列，不重建通知表
	await db.query(`ALTER TABLE ${T_NOTIFICATION} ADD COLUMN IF NOT EXISTS issue_id VARCHAR(24)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_admin_notification_issue ON ${T_NOTIFICATION} (issue_id)`)

	// Supabase PostgREST 默认暴露 public 表；问题表与用户表默认拒绝 anon/authenticated 直读。
	// 后端使用表 owner / service role 连接，不受 RLS 影响。
	for (const table of [T_ISSUE, T_MESSAGE, T_ATTACHMENT, T_SESSION, T_EVENT, 'base_user', 'base_user_session']) {
		await db.query(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY`)
	}

	initialized = true
}

/* ==========================================================================
 * 身份、归属与 App 校验
 * ========================================================================== */

export function hash_guest_token(token) {
	return hashToken(String(token || ''))
}

export function new_guest_token() {
	return generateRandomToken(32)
}

export function hash_ip(req) {
	const forwarded = req?.headers?.['x-forwarded-for']
	const raw = typeof forwarded === 'string' && forwarded ? forwarded.split(',')[0].trim() : req?.socket?.remoteAddress || req?.ip || 'unknown'
	const secret = process.env.CRYPTO_SECRET
	return crypto
		.createHmac('sha256', secret || 'issue-ip')
		.update(String(raw))
		.digest('hex')
}

function actor_is_admin(user) {
	return user?.username === 'admin'
}

async function validate_app_code(appCode) {
	if (appCode === 'index' || appCode === 'unknown') return appCode
	const { rows } = await db.query('SELECT name FROM base_app WHERE name = $1 LIMIT 1', [appCode])
	if (!rows?.length) throw new IssuePayloadError('来源应用不存在')
	return appCode
}

async function get_issue_row(issueId, client = db) {
	const { rows } = await client.query(`SELECT * FROM ${T_ISSUE} WHERE id = $1`, [issueId])
	return rows?.[0] || null
}

function assert_issue_owner(row, user, guestToken) {
	if (!row) throw new IssuePayloadError('问题不存在')
	if (row.user_id) {
		if (!user?.userId || String(row.user_id) !== String(user.userId)) throw new IssuePayloadError('无权访问该问题')
		return
	}
	if (!guestToken || hash_guest_token(guestToken) !== row.guest_token_hash) throw new IssuePayloadError('匿名查询凭证无效')
}

function public_status(status) {
	return status
}

/* ==========================================================================
 * 上传会话与附件
 * ========================================================================== */

/** 服务端检查真实图片内容，返回 MIME 与尺寸；不信任扩展名/客户端 MIME */
export function inspect_image(buffer) {
	if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null
	if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
		if (buffer.length < 24) return null
		return { mime: 'image/png', width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) }
	}
	if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
		let offset = 2
		while (offset + 9 < buffer.length) {
			if (buffer[offset] !== 0xff) {
				offset++
				continue
			}
			const marker = buffer[offset + 1]
			const length = buffer.readUInt16BE(offset + 2)
			if (marker >= 0xc0 && marker <= 0xc3) {
				return { mime: 'image/jpeg', height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) }
			}
			offset += 2 + length
		}
		return null
	}
	if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') {
		const chunk = buffer.subarray(12, 16).toString('ascii')
		if (chunk === 'VP8X' && buffer.length >= 30) {
			const width = 1 + buffer.readUIntLE(24, 3)
			const height = 1 + buffer.readUIntLE(27, 3)
			return { mime: 'image/webp', width, height }
		}
		if (chunk === 'VP8 ' && buffer.length >= 30) {
			return { mime: 'image/webp', width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff }
		}
		if (chunk === 'VP8L' && buffer.length >= 25) {
			const bits = buffer.readUInt32LE(21)
			return { mime: 'image/webp', width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
		}
	}
	return null
}

export async function create_upload_session_async({ user, guestToken, req }) {
	const isUser = Boolean(user?.userId)
	const token = guestToken || (!isUser ? new_guest_token() : '')
	const sessionId = base.getId()
	const objectKey = `issue/${sessionId}/${generateRandomToken(16)}`
	const uploadToken = storageProvider.getUploadToken(ISSUE_BUCKET, {
		scope: `${storageProvider.getBucketName(ISSUE_BUCKET)}:${objectKey}`,
		expires: ISSUE_UPLOAD_TTL_SECONDS,
	})
	const expiresAt = base.getTime(Date.now() + ISSUE_UPLOAD_TTL_SECONDS * 1000)
	await db.query(
		`INSERT INTO ${T_SESSION}
			(id, user_id, guest_token_hash, upload_token_hash, storage_key, expected_count, uploaded_count, status, expires_at, created_at)
		 VALUES ($1, $2, $3, $4, $5, 1, 0, 'pending', $6::timestamp, ${NOW_SQL})`,
		[sessionId, isUser ? user.userId : null, isUser ? null : hash_guest_token(token), hashToken(uploadToken.token), objectKey, expiresAt],
	)
	return {
		sessionId,
		key: objectKey,
		bucket: ISSUE_BUCKET,
		uploadToken: uploadToken.token,
		uploadUrl: 'https://up.qiniup.com',
		expires: ISSUE_UPLOAD_TTL_SECONDS,
		guestToken: isUser ? '' : token,
	}
}

async function fetch_object_buffer(key) {
	const url = storageProvider.getPrivateDownloadUrl(ISSUE_BUCKET, key, 120)
	const res = await fetch(url)
	if (!res.ok) throw new IssuePayloadError('附件读取失败，请重新上传')
	const arrayBuffer = await res.arrayBuffer()
	if (arrayBuffer.byteLength > ISSUE_MAX_IMAGE_BYTES) throw new IssuePayloadError('图片超过 2MB 限制')
	return Buffer.from(arrayBuffer)
}

export async function complete_upload_session_async({ sessionId, user, guestToken, originalName = '' }) {
	const { rows } = await db.query(`SELECT * FROM ${T_SESSION} WHERE id = $1`, [sessionId])
	const session = rows?.[0]
	if (!session) throw new IssuePayloadError('上传会话不存在')
	if (session.user_id) {
		if (!user?.userId || String(session.user_id) !== String(user.userId)) throw new IssuePayloadError('无权使用该上传会话')
	} else if (!guestToken || hash_guest_token(guestToken) !== session.guest_token_hash) {
		throw new IssuePayloadError('匿名上传凭证无效')
	}
	if (session.status === 'expired' || new Date(session.expires_at).getTime() < Date.now()) {
		throw new IssuePayloadError('上传会话已过期')
	}

	const existing = await db.query(`SELECT * FROM ${T_ATTACHMENT} WHERE upload_session_id = $1 LIMIT 1`, [sessionId])
	if (existing.rows?.length) return attachment_to_json(existing.rows[0])

	const meta = await storageProvider.statFile(ISSUE_BUCKET, session.storage_key)
	if (!meta || !Number(meta.fsize)) throw new IssuePayloadError('附件尚未上传成功')
	if (Number(meta.fsize) > ISSUE_MAX_IMAGE_BYTES) {
		await storageProvider.deleteFile(ISSUE_BUCKET, session.storage_key).catch(() => {})
		throw new IssuePayloadError('图片超过 2MB 限制')
	}
	const buffer = await fetch_object_buffer(session.storage_key)
	const image = inspect_image(buffer)
	if (!image || !ALLOWED_IMAGE_TYPES.has(image.mime)) {
		await storageProvider.deleteFile(ISSUE_BUCKET, session.storage_key).catch(() => {})
		throw new IssuePayloadError('只允许上传 JPEG、PNG、WebP 图片')
	}
	if (image.width > ISSUE_MAX_IMAGE_EDGE || image.height > ISSUE_MAX_IMAGE_EDGE) {
		await storageProvider.deleteFile(ISSUE_BUCKET, session.storage_key).catch(() => {})
		throw new IssuePayloadError(`图片尺寸不能超过 ${ISSUE_MAX_IMAGE_EDGE}px`)
	}
	const attachmentId = base.getId()
	const safeName = String(originalName || '')
		.replace(/[\u0000-\u001f\u007f]/g, '')
		.slice(0, 255)
	await db.query(
		`INSERT INTO ${T_ATTACHMENT}
			(id, issue_id, upload_session_id, storage_key, original_name, mime_type, file_size, width, height, status, created_at)
		 VALUES ($1, NULL, $2, $3, $4, $5, $6, $7, $8, 'pending', ${NOW_SQL})`,
		[attachmentId, sessionId, session.storage_key, safeName, image.mime, buffer.length, image.width, image.height],
	)
	await db.query(`UPDATE ${T_SESSION} SET uploaded_count = 1, status = 'completed' WHERE id = $1 AND status = 'pending'`, [sessionId])
	return { id: attachmentId, mimeType: image.mime, fileSize: buffer.length, width: image.width, height: image.height }
}

function attachment_to_json(row) {
	return { id: row.id, mimeType: row.mime_type, fileSize: row.file_size, width: row.width, height: row.height }
}

/** 清理过期未绑定附件；只处理 pending / expired，不触碰已绑定附件 */
export async function cleanup_expired_uploads_async() {
	const { rows } = await db.query(
		`SELECT a.id, a.storage_key FROM ${T_ATTACHMENT} a
		 JOIN ${T_SESSION} s ON s.id = a.upload_session_id
		 WHERE a.status = 'pending' AND a.issue_id IS NULL AND s.expires_at < ${NOW_SQL}`,
	)
	for (const row of rows || []) {
		await storageProvider.deleteFile(ISSUE_BUCKET, row.storage_key).catch(() => {})
		await db.query(`UPDATE ${T_ATTACHMENT} SET status = 'expired' WHERE id = $1 AND issue_id IS NULL`, [row.id])
	}
	await db.query(`UPDATE ${T_SESSION} SET status = 'expired' WHERE status = 'pending' AND expires_at < ${NOW_SQL}`)
	return rows?.length || 0
}

/* ==========================================================================
 * 问题创建 / 查询
 * ========================================================================== */

async function insert_event(client, { issueId, actorType = '', actorId = '', eventType, oldValue = '', newValue = '', description = '' }) {
	await client.query(
		`INSERT INTO ${T_EVENT} (id, issue_id, actor_type, actor_id, event_type, old_value, new_value, description, created_at)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, ${NOW_SQL})`,
		[base.getId(), issueId, actorType, actorId, eventType, oldValue, newValue, description],
	)
}

async function notify_issue_async(client, { issue, title, content, push = false }) {
	return upsert_notification_async({
		appCode: 'issue',
		category: 'user_issue',
		severity: issue.priority === 'urgent' ? 'error' : 'warning',
		title,
		content,
		source: 'user_issue',
		dedupeKey: `issue:${issue.id}`,
		issueId: issue.id,
		metadata: {
			issueId: issue.id,
			issueType: issue.type,
			appCode: issue.app_code,
			isAnonymous: !issue.user_id,
			snippet: String(issue.content || '').slice(0, 80),
		},
		client,
		push,
	})
}

export async function create_issue_async({ user, guestToken = '', payload }) {
	const appCode = await validate_app_code(payload.appCode)
	const anonymous = !user?.userId
	const token = anonymous ? guestToken || new_guest_token() : ''
	const guestHash = anonymous ? hash_guest_token(token) : null
	const contactValue = payload.contactValue ? encryptPassword(payload.contactValue) : ''

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const issueId = base.getId()
		await client.query(
			`INSERT INTO ${T_ISSUE}
				(id, user_id, guest_token_hash, type, title, content, app_code, page_url, client_meta,
				 contact_type, contact_value, status, priority, last_message_at, created_at, updated_at)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, 'pending', 'normal', ${NOW_SQL}, ${NOW_SQL}, ${NOW_SQL})`,
			[
				issueId,
				anonymous ? null : user.userId,
				guestHash,
				payload.type,
				payload.title,
				payload.content,
				appCode,
				payload.pageUrl,
				JSON.stringify(payload.clientMeta || {}),
				payload.contactType,
				contactValue,
			],
		)

		if (payload.attachmentIds?.length) {
			const { rows } = await client.query(
				`SELECT a.id, s.user_id, s.guest_token_hash
				 FROM ${T_ATTACHMENT} a
				 JOIN ${T_SESSION} s ON s.id = a.upload_session_id
				 WHERE a.id = ANY($1::varchar[]) AND a.issue_id IS NULL AND a.status = 'pending'`,
				[payload.attachmentIds],
			)
			if (rows.length !== payload.attachmentIds.length) throw new IssuePayloadError('附件不存在或已被使用')
			for (const row of rows) {
				if (row.user_id) {
					if (!user?.userId || String(row.user_id) !== String(user.userId)) throw new IssuePayloadError('附件归属不匹配')
				} else if (!anonymous || row.guest_token_hash !== guestHash) {
					throw new IssuePayloadError('附件归属不匹配')
				}
			}
			await client.query(`UPDATE ${T_ATTACHMENT} SET issue_id = $1, status = 'attached' WHERE id = ANY($2::varchar[])`, [issueId, payload.attachmentIds])
		}

		await insert_event(client, { issueId, actorType: anonymous ? 'anonymous' : 'user', actorId: anonymous ? '' : user.userId, eventType: 'created' })
		const issue = {
			id: issueId,
			type: payload.type,
			app_code: appCode,
			user_id: anonymous ? null : user.userId,
			content: payload.content,
			priority: 'normal',
		}
		const notice = await notify_issue_async(client, {
			issue,
			title: '收到新的用户问题',
			content: `[${appCode}] ${payload.content.slice(0, 80)}`,
		})
		await client.query('COMMIT')

		push_notification_ws_async({
			id: notice.id,
			appCode: 'issue',
			category: 'user_issue',
			severity: 'warning',
			title: '收到新的用户问题',
			content: `[${appCode}] ${payload.content.slice(0, 80)}`,
			occurrenceCount: notice.occurrenceCount,
			created: notice.created,
		}).catch(() => {})

		return { issueId, guestToken: anonymous ? token : '', status: 'pending' }
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}

export async function list_my_issue_async(userId, { page = 1, size = 20 } = {}) {
	const offset = (page - 1) * size
	const [list, count] = await Promise.all([
		db.query(
			`SELECT id, type, title, LEFT(content, 160) AS content, app_code, status, priority, last_message_at, created_at, updated_at
			 FROM ${T_ISSUE} WHERE user_id = $1 ORDER BY updated_at DESC LIMIT $2 OFFSET $3`,
			[userId, size, offset],
		),
		db.query(`SELECT COUNT(*)::int AS total FROM ${T_ISSUE} WHERE user_id = $1`, [userId]),
	])
	return { items: base.formatDbRows(list.rows || []), total: Number(count.rows?.[0]?.total) || 0, page, size }
}

export async function list_guest_issue_async(guestToken, { page = 1, size = 20 } = {}) {
	const guestHash = hash_guest_token(guestToken)
	const offset = (page - 1) * size
	const [list, count] = await Promise.all([
		db.query(
			`SELECT id, type, title, LEFT(content, 160) AS content, app_code, status, priority, last_message_at, created_at, updated_at
			 FROM ${T_ISSUE} WHERE guest_token_hash = $1 ORDER BY updated_at DESC LIMIT $2 OFFSET $3`,
			[guestHash, size, offset],
		),
		db.query(`SELECT COUNT(*)::int AS total FROM ${T_ISSUE} WHERE guest_token_hash = $1`, [guestHash]),
	])
	return { items: base.formatDbRows(list.rows || []), total: Number(count.rows?.[0]?.total) || 0, page, size }
}

export async function get_issue_detail_async({ issueId, user, guestToken = '', admin = false }) {
	const row = await get_issue_row(issueId)
	if (!row) throw new IssuePayloadError('问题不存在')
	if (!admin) assert_issue_owner(row, user, guestToken)

	const messages = await db.query(
		`SELECT id, sender_type, sender_id, content, is_internal, created_at
		 FROM ${T_MESSAGE} WHERE issue_id = $1 ${admin ? '' : 'AND is_internal = false'} ORDER BY created_at ASC`,
		[issueId],
	)
	const attachments = await db.query(
		`SELECT id, original_name, mime_type, file_size, width, height, status FROM ${T_ATTACHMENT}
		 WHERE issue_id = $1 AND status = 'attached' ORDER BY created_at ASC`,
		[issueId],
	)
	const events = admin
		? await db.query(
				`SELECT id, actor_type, actor_id, event_type, old_value, new_value, description, created_at FROM ${T_EVENT} WHERE issue_id = $1 ORDER BY created_at ASC`,
				[issueId],
			)
		: { rows: [] }

	const detail = base.formatDbRows([row])[0]
	// 匿名凭证哈希不下发前端，避免无必要地扩大凭证材料的暴露面
	delete detail.guest_token_hash
	if (admin && detail.contact_value) {
		try {
			detail.contact_value = decryptPassword(detail.contact_value)
		} catch {
			detail.contact_value = ''
		}
	} else if (detail.contact_value) {
		// 非管理员（含问题本人）只返回“已填写”，不回传联系方式原文
		detail.contact_value = '已填写'
	}
	return {
		...detail,
		messages: base.formatDbRows(messages.rows || []),
		attachments: base.formatDbRows(attachments.rows || []),
		events: base.formatDbRows(events.rows || []),
	}
}

export async function add_user_message_async({ issueId, user, guestToken, content }) {
	const row = await get_issue_row(issueId)
	assert_issue_owner(row, user, guestToken)
	if (['closed', 'rejected'].includes(row.status)) throw new IssuePayloadError('该问题已关闭，不能继续补充')
	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const messageId = base.getId()
		await client.query(
			`INSERT INTO ${T_MESSAGE} (id, issue_id, sender_type, sender_id, content, is_internal, created_at)
			 VALUES ($1, $2, 'user', $3, $4, false, ${NOW_SQL})`,
			[messageId, issueId, user?.userId || '', content],
		)
		const nextStatus = row.status === 'waiting_user' ? 'processing' : row.status
		await client.query(`UPDATE ${T_ISSUE} SET last_message_at = ${NOW_SQL}, status = $2, updated_at = ${NOW_SQL} WHERE id = $1`, [issueId, nextStatus])
		await insert_event(client, {
			issueId,
			actorType: user?.userId ? 'user' : 'anonymous',
			actorId: user?.userId || '',
			eventType: 'user_message',
			oldValue: row.status,
			newValue: nextStatus,
		})
		const notice = await upsert_notification_async({
			appCode: 'issue',
			category: 'user_issue',
			severity: 'warning',
			title: '用户补充了问题',
			content: `问题 ${issueId} 收到新的用户补充`,
			source: 'user_issue',
			dedupeKey: `issue:${issueId}:message:${messageId}`,
			issueId,
			metadata: { issueId, issueType: row.type, appCode: row.app_code, isAnonymous: !row.user_id },
			client,
			push: false,
		})
		await client.query('COMMIT')
		push_notification_ws_async({
			id: notice.id,
			appCode: 'issue',
			category: 'user_issue',
			severity: 'warning',
			title: '用户补充了问题',
			content: `问题 ${issueId} 收到新的用户补充`,
			occurrenceCount: notice.occurrenceCount,
			created: notice.created,
		}).catch(() => {})
		return { messageId, status: nextStatus }
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}

/* ==========================================================================
 * 管理端
 * ========================================================================== */

export async function list_admin_issue_async(filters = {}) {
	const wheres = []
	const binds = []
	if (filters.status) {
		binds.push(filters.status)
		wheres.push(`status = $${binds.length}`)
	}
	if (filters.type) {
		binds.push(filters.type)
		wheres.push(`type = $${binds.length}`)
	}
	if (filters.appCode) {
		binds.push(filters.appCode)
		wheres.push(`app_code = $${binds.length}`)
	}
	if (filters.priority) {
		binds.push(filters.priority)
		wheres.push(`priority = $${binds.length}`)
	}
	if (filters.identity === 'anonymous') wheres.push('user_id IS NULL')
	if (filters.identity === 'user') wheres.push('user_id IS NOT NULL')
	if (filters.keyword) {
		binds.push(`%${filters.keyword}%`)
		wheres.push(`(title ILIKE $${binds.length} OR content ILIKE $${binds.length} OR id = $${binds.length})`)
	}
	const where = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''
	const [list, count] = await Promise.all([
		db.query(
			`SELECT id, user_id, type, title, app_code, status, priority, handled_by, last_message_at, created_at, updated_at
			 FROM ${T_ISSUE} ${where} ORDER BY updated_at DESC LIMIT $${binds.length + 1} OFFSET $${binds.length + 2}`,
			[...binds, filters.size || 20, filters.offset || 0],
		),
		db.query(`SELECT COUNT(*)::int AS total FROM ${T_ISSUE} ${where}`, binds),
	])
	return { items: base.formatDbRows(list.rows || []), total: Number(count.rows?.[0]?.total) || 0, page: filters.page || 1, size: filters.size || 20 }
}

export async function get_attachment_url_async({ attachmentId, user, guestToken = '', admin = false }) {
	const { rows } = await db.query(
		`SELECT a.*, f.user_id, f.guest_token_hash FROM ${T_ATTACHMENT} a
		 JOIN ${T_ISSUE} f ON f.id = a.issue_id WHERE a.id = $1 AND a.status = 'attached'`,
		[attachmentId],
	)
	const row = rows?.[0]
	if (!row) throw new IssuePayloadError('附件不存在')
	if (!admin) {
		if (row.user_id) {
			if (!user?.userId || String(row.user_id) !== String(user.userId)) throw new IssuePayloadError('无权访问该附件')
		} else if (!guestToken || hash_guest_token(guestToken) !== row.guest_token_hash) {
			throw new IssuePayloadError('无权访问该附件')
		}
	}
	// 不直接下发存储桶地址；改为带签名、短时效的同源代理地址，
	// 即使七牛空间误配为公开，客户端也无法获得永久公开 URL。
	const expires = Math.floor(Date.now() / 1000) + 300
	const signature = sign_attachment_access(attachmentId, expires)
	return {
		url: `/api/issue/attachment-file?id=${encodeURIComponent(attachmentId)}&expires=${expires}&signature=${signature}`,
		expires: 300,
	}
}

function sign_attachment_access(attachmentId, expires) {
	const secret = process.env.CRYPTO_SECRET
	if (!secret) throw new Error('缺少 CRYPTO_SECRET，无法生成附件访问签名')
	return crypto.createHmac('sha256', secret).update(`attachment:${attachmentId}:${expires}`).digest('hex')
}

function verify_attachment_access(attachmentId, expires, signature) {
	const deadline = Number(expires)
	if (!Number.isFinite(deadline) || deadline < Math.floor(Date.now() / 1000)) return false
	const expected = sign_attachment_access(attachmentId, deadline)
	const actual = String(signature || '')
	if (actual.length !== expected.length) return false
	return crypto.timingSafeEqual(Buffer.from(actual), Buffer.from(expected))
}

export async function read_attachment_for_proxy_async({ attachmentId, expires, signature }) {
	const id = sanitize_id(attachmentId, '附件 id')
	if (!verify_attachment_access(id, expires, signature)) throw new IssuePayloadError('附件访问凭证无效或已过期')
	const { rows } = await db.query(`SELECT id, storage_key, original_name, mime_type FROM ${T_ATTACHMENT} WHERE id = $1 AND status = 'attached'`, [id])
	const row = rows?.[0]
	if (!row) throw new IssuePayloadError('附件不存在')
	const url = storageProvider.getPrivateDownloadUrl(ISSUE_BUCKET, row.storage_key, 120)
	const res = await fetch(url)
	if (!res.ok) throw new IssuePayloadError('附件读取失败，请稍后重试')
	const buffer = Buffer.from(await res.arrayBuffer())
	if (buffer.byteLength > ISSUE_MAX_IMAGE_BYTES) throw new IssuePayloadError('附件超过大小限制')
	return { buffer, mimeType: row.mime_type || 'application/octet-stream', originalName: row.original_name || 'attachment' }
}

export async function update_issue_status_async({ issueId, status, adminUser, client: outerClient }) {
	const client = outerClient || (await db.connect())
	const own = !outerClient
	try {
		if (own) await client.query('BEGIN')
		const row = await get_issue_row(issueId, client)
		if (!row) throw new IssuePayloadError('问题不存在')
		const next = assert_status_transition(row.status, status)
		await client.query(`UPDATE ${T_ISSUE} SET status = $2, handled_by = $3, handled_at = ${NOW_SQL}, updated_at = ${NOW_SQL} WHERE id = $1`, [
			issueId,
			next,
			adminUser?.userId || 'admin',
		])
		await insert_event(client, {
			issueId,
			actorType: 'admin',
			actorId: adminUser?.userId || 'admin',
			eventType: 'status_changed',
			oldValue: row.status,
			newValue: next,
		})
		await set_issue_notification_status_async(issueId, next === 'resolved' || next === 'closed' ? 'resolved' : 'processing', client)
		if (own) await client.query('COMMIT')
		return { id: issueId, status: next }
	} catch (error) {
		if (own) await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		if (own) client.release()
	}
}

export async function add_admin_message_async({ issueId, adminUser, content, isInternal = false }) {
	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const row = await get_issue_row(issueId, client)
		if (!row) throw new IssuePayloadError('问题不存在')
		const messageId = base.getId()
		await client.query(
			`INSERT INTO ${T_MESSAGE} (id, issue_id, sender_type, sender_id, content, is_internal, created_at)
			 VALUES ($1, $2, 'admin', $3, $4, $5, ${NOW_SQL})`,
			[messageId, issueId, adminUser?.userId || 'admin', content, Boolean(isInternal)],
		)
		let nextStatus = row.status
		if (!isInternal && !['resolved', 'closed', 'rejected'].includes(row.status)) nextStatus = 'replied'
		await client.query(
			`UPDATE ${T_ISSUE} SET last_message_at = ${NOW_SQL}, status = $2, handled_by = $3, handled_at = ${NOW_SQL}, updated_at = ${NOW_SQL} WHERE id = $1`,
			[issueId, nextStatus, adminUser?.userId || 'admin'],
		)
		await insert_event(client, {
			issueId,
			actorType: 'admin',
			actorId: adminUser?.userId || 'admin',
			eventType: isInternal ? 'internal_note' : 'public_reply',
			oldValue: row.status,
			newValue: nextStatus,
			description: isInternal ? '内部备注' : '公开回复',
		})
		await set_issue_notification_status_async(issueId, nextStatus === 'resolved' || nextStatus === 'closed' ? 'resolved' : 'processing', client)
		await client.query('COMMIT')
		return { messageId, status: nextStatus, isInternal: Boolean(isInternal) }
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}

export async function update_issue_priority_async({ issueId, priority, adminUser }) {
	const { rows } = await db.query(
		`UPDATE ${T_ISSUE} SET priority = $2, handled_by = $3, handled_at = ${NOW_SQL}, updated_at = ${NOW_SQL} WHERE id = $1 RETURNING id`,
		[issueId, priority, adminUser?.userId || 'admin'],
	)
	if (!rows?.length) throw new IssuePayloadError('问题不存在')
	await db.query(
		`INSERT INTO ${T_EVENT} (id, issue_id, actor_type, actor_id, event_type, new_value, created_at)
		 VALUES ($1, $2, 'admin', $3, 'priority_changed', $4, ${NOW_SQL})`,
		[base.getId(), issueId, adminUser?.userId || 'admin', priority],
	)
	return { id: issueId, priority }
}

export function public_issue_status_list() {
	return ISSUE_STATUSES.map(status => ({ status, label: public_status(status) }))
}
