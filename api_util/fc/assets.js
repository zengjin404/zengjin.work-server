import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_row, format_rows, sanitize_id, sanitize_int, sanitize_json_obj, sanitize_text, with_tx_async } from './common.js'
import {
	ALLOWED_PLATFORMS,
	FC_BUCKET,
	FC_CDN_ORIGIN,
	FC_ROOT_PREFIX,
	UPLOAD_RULES,
	assert_fc_managed_key,
	delete_fc_object_async,
	extract_ext,
	issue_fc_upload_token,
	list_all_fc_objects_async,
	list_fc_objects_async,
	stat_fc_object_async,
} from './storage.js'

function sanitize_sha256(val) {
	if (val === undefined || val === null || val === '') return null
	const s = String(val).trim().toLowerCase()
	if (!/^[a-f0-9]{64}$/.test(s)) {
		throw new FcError('sha256 格式无效，必须为 64 位十六进制字符串')
	}
	return s
}

/**
 * 资产查重（按 assetType + platformCode + sha256）
 */
export async function admin_asset_check_async(body = {}) {
	const assetType = String(body.assetType || body.asset_type || '').trim().toLowerCase()
	if (!UPLOAD_RULES[assetType]) throw new FcError(`不支持的资源类型: ${assetType || '空'}`)

	const platformCode = String(body.platformCode || body.platform_code || (assetType === 'rom' ? 'nes' : '')).trim().toLowerCase()
	if (assetType === 'rom' && !ALLOWED_PLATFORMS.has(platformCode)) {
		throw new FcError(`不支持的平台: ${platformCode}`)
	}

	const sha256 = sanitize_sha256(body.sha256)
	if (!sha256) throw new FcError('sha256 参数缺失')

	const { rows } = await db.query(
		`SELECT * FROM fc_asset
		 WHERE asset_type = $1 AND platform_code = $2 AND sha256 = $3 AND status <> 'deleted'
		 LIMIT 1`,
		[assetType, platformCode, sha256],
	)

	if (!rows.length) return { exists: false, asset: null }
	return { exists: true, asset: format_row(rows[0]) }
}

/**
 * 获取受限上传凭证
 */
export function admin_asset_token_async(body = {}) {
	return issue_fc_upload_token(body)
}

/**
 * 登记七牛已上传资产（校验 Key 范围 + 七牛对象存在性）
 */
export async function admin_asset_register_async(body = {}) {
	const assetType = String(body.assetType || body.asset_type || '').trim().toLowerCase()
	const rule = UPLOAD_RULES[assetType]
	if (!rule) throw new FcError(`不支持的资源类型: ${assetType || '空'}`)

	const platformCode = String(body.platformCode || body.platform_code || (assetType === 'rom' ? 'nes' : '')).trim().toLowerCase()
	if (assetType === 'rom' && !ALLOWED_PLATFORMS.has(platformCode)) {
		throw new FcError(`不支持的平台: ${platformCode}`)
	}

	const storageKey = assert_fc_managed_key(body.storageKey || body.storage_key)
	const originalName = sanitize_text(body.originalName || body.original_name || storageKey.split('/').pop(), 255, { label: '原始文件名' })
	const ext = extract_ext(originalName) || extract_ext(storageKey)
	if (!ext || !rule.exts.includes(ext)) {
		throw new FcError(`不支持的文件扩展名: ${ext || '无'}`)
	}

	const sha256 = sanitize_sha256(body.sha256)
	const mimeType = sanitize_text(body.mimeType || body.mime_type, 100, { label: 'MIME 类型' })
	const metadata = sanitize_json_obj(body.metadata, { allowNull: false, label: '资产 metadata' })

	// 核实七牛对象真实存在
	const stat = await stat_fc_object_async(storageKey)
	if (!stat) {
		throw new FcError('七牛存储中未找到该对象，请先完成文件上传')
	}

	const fileSize = Number(stat.fsize ?? body.fileSize ?? body.file_size ?? 0)
	if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > rule.maxSize) {
		throw new FcError('文件大小异常或超出限制')
	}

	const id = base.getId()
	const url = `${FC_CDN_ORIGIN}/${storageKey}`

	try {
		const { rows } = await db.query(
			`INSERT INTO fc_asset
				(id, asset_type, platform_code, storage_provider, bucket, storage_key, url, original_name, extension, mime_type, file_size, sha256, metadata, status, insert_time)
			 VALUES ($1, $2, $3, 'qiniu', $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, 'active', ${NOW_SQL})
			 RETURNING *`,
			[id, assetType, platformCode, FC_BUCKET, storageKey, url, originalName, ext, mimeType || stat.mimeType || '', fileSize, sha256, JSON.stringify(metadata)],
		)
		return format_row(rows[0])
	} catch (error) {
		if (error?.code === '23505') {
			throw new FcError('该存储 Key 或相同 SHA-256 的资产已存在，请直接复用已有资产')
		}
		throw error
	}
}

/**
 * 解除游戏与资产的关联（不删 fc_asset 与七牛文件）
 */
export async function admin_asset_unlink_async(body = {}) {
	const gameId = sanitize_id(body.gameId || body.game_id, 'gameId')
	const assetId = sanitize_id(body.assetId || body.asset_id, 'assetId')
	const usage = body.usage ? String(body.usage).trim().toLowerCase() : ''

	await with_tx_async(async client => {
		if (usage) {
			await client.query('DELETE FROM fc_game_asset WHERE game_id = $1 AND asset_id = $2 AND usage = $3', [gameId, assetId, usage])
		} else {
			await client.query('DELETE FROM fc_game_asset WHERE game_id = $1 AND asset_id = $2', [gameId, assetId])
		}
	})
	return { gameId, assetId }
}

/**
 * 资源巡检（统计、孤立资产、待清理资产；可选 checkStorage=1 核对七牛对象）
 */
export async function admin_asset_inspect_async(query = {}) {
	const [summaryRes, orphanRes, pendingRes, allAssetsRes] = await Promise.all([
		db.query(`
			SELECT
				COUNT(*) FILTER (WHERE status <> 'deleted')::int AS total,
				COUNT(*) FILTER (WHERE asset_type = 'rom' AND status <> 'deleted')::int AS rom_count,
				COUNT(*) FILTER (WHERE asset_type = 'cover' AND status <> 'deleted')::int AS cover_count,
				COUNT(*) FILTER (WHERE asset_type = 'screenshot' AND status <> 'deleted')::int AS screenshot_count,
				COUNT(*) FILTER (WHERE status = 'active')::int AS active_count,
				COUNT(*) FILTER (WHERE status = 'pending_delete')::int AS pending_count
			FROM fc_asset
		`),
		db.query(`
			SELECT a.*
			FROM fc_asset a
			WHERE a.status <> 'deleted'
			  AND NOT EXISTS (SELECT 1 FROM fc_game_asset ga WHERE ga.asset_id = a.id)
			ORDER BY a.insert_time DESC
			LIMIT 100
		`),
		db.query(`
			SELECT a.*
			FROM fc_asset a
			WHERE a.status = 'pending_delete'
			ORDER BY a.insert_time DESC
			LIMIT 100
		`),
		db.query(`
			SELECT a.*,
			       COALESCE(
			         json_agg(json_build_object('id', g.id, 'name', g.name, 'usage', ga.usage))
			         FILTER (WHERE g.id IS NOT NULL),
			         '[]'::json
			       ) AS games
			FROM fc_asset a
			LEFT JOIN fc_game_asset ga ON ga.asset_id = a.id
			LEFT JOIN fc_game g ON g.id = ga.game_id
			WHERE a.status <> 'deleted'
			GROUP BY a.id
			ORDER BY a.insert_time DESC
			LIMIT 200
		`),
	])

	const result = {
		summary: summaryRes.rows[0] || { total: 0, rom_count: 0, cover_count: 0, screenshot_count: 0, active_count: 0, pending_count: 0 },
		orphans: format_rows(orphanRes.rows),
		pending: format_rows(pendingRes.rows),
		assets: format_rows(allAssetsRes.rows),
		storageCheck: null,
	}

	if (String(query.checkStorage) === '1') {
		const listed = await list_all_fc_objects_async(FC_ROOT_PREFIX, { pageSize: 500, maxItems: 5000 })
		const items = (listed?.items || []).filter(item => !item.key.startsWith('apps/fc/cores/') && !item.key.startsWith('apps/fc/shaders/'))
		const remoteKeys = new Set(items.map(i => i.key))

		const dbActiveRes = await db.query(
			"SELECT id, storage_key, asset_type, original_name, file_size FROM fc_asset WHERE status <> 'deleted'",
		)
		const dbKeys = new Set(dbActiveRes.rows.map(r => r.storage_key))

		result.storageCheck = {
			totalRemote: items.length,
			truncated: Boolean(listed?.truncated),
			missingObjects: dbActiveRes.rows.filter(r => !remoteKeys.has(r.storage_key)),
			untrackedObjects: items
				.filter(i => !dbKeys.has(i.key))
				.map(i => ({ key: i.key, fsize: Number(i.fsize) || 0, putTime: i.putTime || 0 })),
		}
	}

	return result
}

/**
 * 标记孤立资产为待清理（存在引用时拒绝）
 */
export async function admin_asset_mark_pending_async(body = {}) {
	const assetId = sanitize_id(body.assetId || body.id, 'assetId')

	const { rows: refRows } = await db.query('SELECT COUNT(*)::int AS cnt FROM fc_game_asset WHERE asset_id = $1', [assetId])
	if ((refRows[0]?.cnt || 0) > 0) {
		throw new FcError('该资产仍被游戏引用，无法标记为待清理')
	}

	const { rows } = await db.query(
		`UPDATE fc_asset SET status = 'pending_delete' WHERE id = $1 AND status = 'active' RETURNING *`,
		[assetId],
	)
	if (!rows.length) throw new FcError('资产不存在或当前状态不可标记')
	return format_row(rows[0])
}

/**
 * 取消待清理标记（恢复为 active）
 */
export async function admin_asset_unmark_pending_async(body = {}) {
	const assetId = sanitize_id(body.assetId || body.id, 'assetId')
	const { rows } = await db.query(
		`UPDATE fc_asset SET status = 'active' WHERE id = $1 AND status = 'pending_delete' RETURNING *`,
		[assetId],
	)
	if (!rows.length) throw new FcError('资产不存在或当前非待清理状态')
	return format_row(rows[0])
}

/**
 * 安全物理清理资产（强校验：0 引用 + apps/fc/ 非受保护目录 + 幂等可恢复删七牛再改库）
 */
export async function admin_asset_cleanup_async(body = {}) {
	const assetId = sanitize_id(body.assetId || body.id, 'assetId')

	const { rows } = await db.query('SELECT * FROM fc_asset WHERE id = $1', [assetId])
	if (!rows.length) throw new FcError('资产不存在')
	const asset = rows[0]
	if (asset.status === 'deleted') throw new FcError('资产已删除')

	// 1. 校验引用计数必须为 0
	const { rows: refRows } = await db.query('SELECT COUNT(*)::int AS cnt FROM fc_game_asset WHERE asset_id = $1', [assetId])
	if ((refRows[0]?.cnt || 0) > 0) {
		throw new FcError('该资产仍被游戏引用，禁止物理删除')
	}

	// 2. 校验 Key 必须在 apps/fc/ 且非 cores/shaders
	assert_fc_managed_key(asset.storage_key, { allowProtected: false })

	// 3. 幂等删除七牛对象：若对象已不存在（如上次七牛删成功但写库失败），直接放行写库恢复
	const remoteStat = await stat_fc_object_async(asset.storage_key)
	if (remoteStat) {
		try {
			await delete_fc_object_async(asset.storage_key)
		} catch (err) {
			if (!String(err?.message || '').includes('612')) throw err
		}
	}

	await db.query(`UPDATE fc_asset SET status = 'deleted', delete_time = ${NOW_SQL} WHERE id = $1`, [assetId])
	return { id: assetId, storage_key: asset.storage_key }
}

/**
 * 清理七牛中未在 fc_asset 登记的孤立对象（强校验：apps/fc/ 非受保护目录 + DB 无活跃记录）
 */
export async function admin_asset_cleanup_untracked_async(body = {}) {
	const rawKeys = Array.isArray(body.keys) ? body.keys : body.storageKey || body.key ? [body.storageKey || body.key] : []
	const uniqueKeys = [...new Set(rawKeys.map(k => String(k || '').trim()).filter(Boolean))].slice(0, 50)
	if (!uniqueKeys.length) throw new FcError('请提供至少一个待清理对象 Key')

	const safeKeys = uniqueKeys.map(k => assert_fc_managed_key(k, { allowProtected: false }))
	const { rows: trackedRows } = await db.query(
		"SELECT storage_key FROM fc_asset WHERE storage_key = ANY($1) AND status <> 'deleted'",
		[safeKeys],
	)
	const trackedSet = new Set((trackedRows || []).map(r => r.storage_key))

	const deleted = []
	const skipped = []
	for (const key of safeKeys) {
		if (trackedSet.has(key)) {
			skipped.push({ key, reason: '数据库中仍存在活跃登记记录' })
			continue
		}
		try {
			await delete_fc_object_async(key)
			deleted.push(key)
		} catch (err) {
			if (String(err?.message || '').includes('612')) {
				deleted.push(key)
			} else {
				skipped.push({ key, reason: err?.message || '删除失败' })
			}
		}
	}

	return { deleted, skipped }
}
