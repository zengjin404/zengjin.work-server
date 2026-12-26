import crypto from 'node:crypto'

import provider from '#api_util/_storage_provider.js'
import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_row, format_rows, sanitize_id, sanitize_int, sanitize_text, with_tx_async } from './common.js'
import { sanitize_user_id } from './sync.js'

// 遵守 docs/_storage.md §0 四桶职责边界：用户动态云存档落 zengjin-file 桶
export const FC_SAVE_BUCKET = 'file'
export const FC_SAVE_BUCKET_NAME = 'zengjin-file'
export const FC_SAVE_ROOT_PREFIX = 'fc_saves/'

export const MAX_SAVES_PER_USER = 100
export const MAX_TOTAL_BYTES_PER_USER = 50 * 1024 * 1024 // 50 MB
export const MAX_SAVE_FILE_SIZE = 2 * 1024 * 1024 // 2 MB
export const MAX_THUMB_FILE_SIZE = 256 * 1024 // 256 KB
const ALLOWED_SAVE_TYPES = new Set(['state', 'auto', 'sram'])
const ALLOWED_THUMB_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp'])
const SHA256_RE = /^[a-f0-9]{64}$/

const SAVE_RATE_WINDOW_MS = 60 * 1000
const saveRateMap = new Map()

function check_save_rate(userId, max = 30) {
	const now = Date.now()
	if (saveRateMap.size > 5000) {
		for (const [k, rec] of saveRateMap.entries()) {
			if (now - rec.start > SAVE_RATE_WINDOW_MS * 2) saveRateMap.delete(k)
		}
	}
	const rec = saveRateMap.get(userId)
	if (!rec || now - rec.start > SAVE_RATE_WINDOW_MS) {
		saveRateMap.set(userId, { start: now, count: 1 })
		return true
	}
	if (rec.count >= max) return false
	rec.count++
	return true
}

function clean_key_part(val, fallback = 'default', maxLen = 64) {
	const cleaned = String(val ?? '')
		.trim()
		.replace(/[^a-zA-Z0-9._-]/g, '_')
		.slice(0, maxLen)
	return cleaned || fallback
}

/**
 * 规范化 7 维隔离存档键，确保与前端 build_save_key 严格一致
 */
export function normalize_save_meta(raw = {}) {
	const platformCode = clean_key_part(raw.platform_code ?? raw.platformCode ?? 'nes', 'nes', 32).toLowerCase()
	const gameId = sanitize_id(raw.game_id ?? raw.gameId, 'gameId')
	const romChecksum = clean_key_part(raw.rom_checksum ?? raw.romChecksum ?? 'default', 'default', 80)
	const coreName = clean_key_part(raw.core_name ?? raw.coreName ?? 'fceumm', 'fceumm', 64)
	const coreVersion = clean_key_part(raw.core_version ?? raw.coreVersion ?? 'v1.22.2', 'v1.22.2', 32)
	const saveType = String(raw.save_type ?? raw.saveType ?? 'state').trim().toLowerCase()
	if (!ALLOWED_SAVE_TYPES.has(saveType)) {
		throw new FcError(`不支持的存档类型: ${saveType}`)
	}
	const slotIndex = sanitize_int(raw.slot_index ?? raw.slotIndex, {
		defaultVal: saveType === 'state' ? 1 : 0,
		min: 0,
		max: 5,
		label: '存档槽位',
	})
	const saveKey = [platformCode, gameId, romChecksum, coreName, coreVersion, saveType, String(slotIndex)].join('::')
	return {
		platformCode,
		gameId,
		romChecksum,
		coreName,
		coreVersion,
		saveType,
		slotIndex,
		saveKey,
	}
}

export function build_user_save_storage_key(userId, gameId, { isThumb = false, thumbExt = '.png' } = {}) {
	const safeUser = clean_key_part(userId, 'u', 40)
	const safeGame = clean_key_part(gameId, 'g', 20)
	const ts = Date.now()
	const rand = crypto.randomBytes(6).toString('hex')
	if (isThumb) {
		const ext = ALLOWED_THUMB_EXTS.has(thumbExt) ? thumbExt : '.png'
		return `${FC_SAVE_ROOT_PREFIX}${safeUser}/${safeGame}/${ts}_${rand}_thumb${ext}`
	}
	return `${FC_SAVE_ROOT_PREFIX}${safeUser}/${safeGame}/${ts}_${rand}.bin`
}

export function assert_user_save_key(key, userId, gameId = '') {
	const raw = String(key || '').trim()
	if (!raw || raw.includes('..') || raw.includes('\\') || raw.startsWith('/')) {
		throw new FcError('非法云存档存储路径')
	}
	const safeUser = clean_key_part(userId, 'u', 40)
	const expectedPrefix = gameId ? `${FC_SAVE_ROOT_PREFIX}${safeUser}/${clean_key_part(gameId, 'g', 20)}/` : `${FC_SAVE_ROOT_PREFIX}${safeUser}/`
	if (!raw.startsWith(expectedPrefix)) {
		throw new FcError('云存档路径越权或归属不匹配')
	}
	return raw
}

async function read_user_quota_async(userId, excludeSaveKey = '') {
	const binds = [userId]
	let sql = 'SELECT COUNT(*)::int AS cnt, COALESCE(SUM(file_size + thumb_size), 0)::bigint AS used_bytes FROM fc_user_save WHERE user_id = $1'
	if (excludeSaveKey) {
		binds.push(excludeSaveKey)
		sql += ' AND save_key <> $2'
	}
	const { rows } = await db.query(sql, binds)
	return {
		count: Number(rows?.[0]?.cnt || 0),
		usedBytes: Number(rows?.[0]?.used_bytes || 0),
	}
}

function format_save_row(row) {
	const r = format_row(row)
	return {
		id: r.id,
		save_id: r.save_key,
		save_key: r.save_key,
		platform_code: r.platform_code,
		game_id: r.game_id,
		rom_checksum: r.rom_checksum,
		core_name: r.core_name,
		core_version: r.core_version,
		save_type: r.save_type,
		slot_index: Number(r.slot_index) || 0,
		file_size: Number(r.file_size) || 0,
		thumb_size: Number(r.thumb_size) || 0,
		has_thumb: Boolean(r.thumb_key),
		sha256: r.sha256 || '',
		client_updated_at: Number(r.client_updated_at) || 0,
		updated_at: r.update_time || r.insert_time || '',
	}
}

/**
 * 列出当前用户云存档元数据（支持按 gameId 过滤），并返回配额使用情况
 */
export async function list_user_saves_async({ userId: rawUid, query = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	const binds = [userId]
	let where = 'WHERE user_id = $1'
	if (query.gameId) {
		binds.push(sanitize_id(query.gameId, 'gameId'))
		where += ` AND game_id = $${binds.length}`
	}

	const [listRes, quota] = await Promise.all([
		db.query(
			`SELECT id, save_key, platform_code, game_id, rom_checksum, core_name, core_version,
			        save_type, slot_index, thumb_key, file_size, thumb_size, sha256,
			        client_updated_at, insert_time, update_time
			 FROM fc_user_save
			 ${where}
			 ORDER BY update_time DESC NULLS LAST, insert_time DESC
			 LIMIT 200`,
			binds,
		),
		read_user_quota_async(userId),
	])

	return {
		list: (listRes.rows || []).map(format_save_row),
		quota: {
			count: quota.count,
			maxCount: MAX_SAVES_PER_USER,
			usedBytes: quota.usedBytes,
			maxBytes: MAX_TOTAL_BYTES_PER_USER,
			maxFileBytes: MAX_SAVE_FILE_SIZE,
		},
	}
}

/**
 * 签发 zengjin-file 单 Key 受限云存档上传凭证（含配额检查）
 */
export async function issue_user_save_token_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	if (!check_save_rate(userId, 30)) {
		throw new FcError('云存档请求过于频繁，请稍后再试')
	}

	const meta = normalize_save_meta(body)
	const fileSize = Number(body.fileSize ?? body.file_size ?? 0)
	if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_SAVE_FILE_SIZE) {
		throw new FcError(`存档文件大小异常或超出上限（最大 ${Math.round(MAX_SAVE_FILE_SIZE / 1024 / 1024)} MB）`)
	}

	const includeThumb = Boolean(body.includeThumb ?? body.hasThumb)
	const thumbSize = includeThumb ? Number(body.thumbSize ?? body.thumb_size ?? 0) : 0
	if (includeThumb && (!Number.isFinite(thumbSize) || thumbSize <= 0 || thumbSize > MAX_THUMB_FILE_SIZE)) {
		throw new FcError(`存档缩略图大小超出上限（最大 ${Math.round(MAX_THUMB_FILE_SIZE / 1024)} KB）`)
	}

	// 覆盖同 save_key 时排除旧记录，避免配额重复计算
	const quota = await read_user_quota_async(userId, meta.saveKey)
	if (quota.count + 1 > MAX_SAVES_PER_USER) {
		throw new FcError(`云存档数量已达上限（${MAX_SAVES_PER_USER} 个），请先删除旧存档`)
	}
	if (quota.usedBytes + fileSize + thumbSize > MAX_TOTAL_BYTES_PER_USER) {
		throw new FcError(`云存档空间已达上限（${Math.round(MAX_TOTAL_BYTES_PER_USER / 1024 / 1024)} MB），请先清理部分存档`)
	}

	const bucketName = provider.getBucketName(FC_SAVE_BUCKET) || FC_SAVE_BUCKET_NAME
	const storageKey = build_user_save_storage_key(userId, meta.gameId)
	const stateTokenInfo = provider.getUploadToken(FC_SAVE_BUCKET, {
		scope: `${bucketName}:${storageKey}`,
		insertOnly: 1,
		expires: 600,
		fsizeLimit: MAX_SAVE_FILE_SIZE,
	})

	let thumb = null
	if (includeThumb) {
		const rawExt = String(body.thumbExt || '.png').toLowerCase()
		const thumbKey = build_user_save_storage_key(userId, meta.gameId, { isThumb: true, thumbExt: rawExt })
		const thumbTokenInfo = provider.getUploadToken(FC_SAVE_BUCKET, {
			scope: `${bucketName}:${thumbKey}`,
			insertOnly: 1,
			expires: 600,
			fsizeLimit: MAX_THUMB_FILE_SIZE,
		})
		thumb = {
			key: thumbKey,
			token: thumbTokenInfo.token,
			maxSize: MAX_THUMB_FILE_SIZE,
		}
	}

	return {
		saveKey: meta.saveKey,
		key: storageKey,
		token: stateTokenInfo.token,
		maxSize: MAX_SAVE_FILE_SIZE,
		expires: 600,
		thumb,
	}
}

/**
 * 核验七牛对象存在性并原子写入云存档元数据，覆盖时自动清理旧对象
 */
export async function commit_user_save_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	if (!check_save_rate(userId, 30)) {
		throw new FcError('云存档提交过于频繁，请稍后再试')
	}

	const meta = normalize_save_meta(body)
	const storageKey = assert_user_save_key(body.storageKey || body.key, userId, meta.gameId)
	const rawThumbKey = String(body.thumbKey || '').trim()
	const thumbKey = rawThumbKey ? assert_user_save_key(rawThumbKey, userId, meta.gameId) : ''

	const sha256Raw = String(body.sha256 || '').trim().toLowerCase()
	if (sha256Raw && !SHA256_RE.test(sha256Raw)) {
		throw new FcError('sha256 格式无效')
	}
	const clientUpdatedAt = Math.max(0, Math.min(Date.now() + 10 * 60 * 1000, Number(body.clientUpdatedAt ?? body.client_updated_at ?? Date.now()) || Date.now()))

	const [stateStat, thumbStat] = await Promise.all([
		provider.statFile(FC_SAVE_BUCKET, storageKey),
		thumbKey ? provider.statFile(FC_SAVE_BUCKET, thumbKey) : Promise.resolve(null),
	])
	if (!stateStat) {
		throw new FcError('未在云端找到已上传的存档文件，请重试上传')
	}

	const fileSize = Number(stateStat.fsize || 0)
	if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_SAVE_FILE_SIZE) {
		throw new FcError('云端存档文件大小异常或超限')
	}
	const thumbSize = thumbKey && thumbStat ? Number(thumbStat.fsize || 0) : 0
	const finalThumbKey = thumbKey && thumbStat ? thumbKey : ''
	if (thumbSize > MAX_THUMB_FILE_SIZE) {
		throw new FcError('云端缩略图文件大小超限')
	}

	const { savedRow, oldKeys } = await with_tx_async(async client => {
		const { rows: oldRows } = await client.query('SELECT id, storage_key, thumb_key FROM fc_user_save WHERE user_id = $1 AND save_key = $2', [
			userId,
			meta.saveKey,
		])
		const keysToClean = []
		if (oldRows?.length) {
			if (oldRows[0].storage_key && oldRows[0].storage_key !== storageKey) keysToClean.push(oldRows[0].storage_key)
			if (oldRows[0].thumb_key && oldRows[0].thumb_key !== finalThumbKey) keysToClean.push(oldRows[0].thumb_key)
		}

		// 再次事务内校验配额（仅对新建槽位或扩容做校验）
		const { rows: qRows } = await client.query(
			'SELECT COUNT(*)::int AS cnt, COALESCE(SUM(file_size + thumb_size), 0)::bigint AS used_bytes FROM fc_user_save WHERE user_id = $1 AND save_key <> $2',
			[userId, meta.saveKey],
		)
		const cnt = Number(qRows?.[0]?.cnt || 0)
		const used = Number(qRows?.[0]?.used_bytes || 0)
		if (cnt + 1 > MAX_SAVES_PER_USER) {
			throw new FcError(`云存档数量已达上限（${MAX_SAVES_PER_USER} 个）`)
		}
		if (used + fileSize + thumbSize > MAX_TOTAL_BYTES_PER_USER) {
			throw new FcError(`云存档空间已达上限（${Math.round(MAX_TOTAL_BYTES_PER_USER / 1024 / 1024)} MB）`)
		}

		const { rows: upRows } = await client.query(
			`INSERT INTO fc_user_save
				(id, user_id, save_key, platform_code, game_id, rom_checksum, core_name, core_version,
				 save_type, slot_index, storage_bucket, storage_key, thumb_key, file_size, thumb_size,
				 sha256, client_updated_at, insert_time, update_time)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, ${NOW_SQL}, ${NOW_SQL})
			 ON CONFLICT (user_id, save_key) DO UPDATE SET
			   storage_key = EXCLUDED.storage_key,
			   thumb_key = EXCLUDED.thumb_key,
			   file_size = EXCLUDED.file_size,
			   thumb_size = EXCLUDED.thumb_size,
			   sha256 = EXCLUDED.sha256,
			   client_updated_at = EXCLUDED.client_updated_at,
			   update_time = ${NOW_SQL}
			 RETURNING *`,
			[
				base.getId(),
				userId,
				meta.saveKey,
				meta.platformCode,
				meta.gameId,
				meta.romChecksum,
				meta.coreName,
				meta.coreVersion,
				meta.saveType,
				meta.slotIndex,
				FC_SAVE_BUCKET,
				storageKey,
				finalThumbKey,
				fileSize,
				thumbSize,
				sha256Raw,
				Math.round(clientUpdatedAt),
			],
		)
		return { savedRow: upRows[0], oldKeys: keysToClean }
	})

	// 异步 best-effort 清理被覆盖的旧对象，失败不影响主流程
	for (const oldKey of oldKeys) {
		provider.deleteFile(FC_SAVE_BUCKET, oldKey).catch(() => {})
	}

	const quota = await read_user_quota_async(userId)
	return {
		save: format_save_row(savedRow),
		quota: {
			count: quota.count,
			maxCount: MAX_SAVES_PER_USER,
			usedBytes: quota.usedBytes,
			maxBytes: MAX_TOTAL_BYTES_PER_USER,
			maxFileBytes: MAX_SAVE_FILE_SIZE,
		},
	}
}

/**
 * 校验归属后签发 5 分钟短时私有下载地址（zengjin-file 桶）
 */
export async function get_user_save_download_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	const id = body.id ? sanitize_id(body.id, 'id') : ''
	const saveKey = body.saveKey || body.save_key ? sanitize_text(body.saveKey || body.save_key, 200, { label: 'saveKey' }) : ''
	if (!id && !saveKey) {
		throw new FcError('请提供存档 id 或 saveKey')
	}

	const { rows } = id
		? await db.query('SELECT * FROM fc_user_save WHERE id = $1 AND user_id = $2 LIMIT 1', [id, userId])
		: await db.query('SELECT * FROM fc_user_save WHERE save_key = $1 AND user_id = $2 LIMIT 1', [saveKey, userId])

	if (!rows?.length) {
		throw new FcError('云存档不存在或无权访问')
	}
	const rec = rows[0]
	assert_user_save_key(rec.storage_key, userId, rec.game_id)

	const downloadUrl = provider.getPrivateDownloadUrl(FC_SAVE_BUCKET, rec.storage_key, 300)
	const thumbUrl = rec.thumb_key ? provider.getPrivateDownloadUrl(FC_SAVE_BUCKET, rec.thumb_key, 300) : ''

	return {
		save: format_save_row(rec),
		downloadUrl,
		thumbUrl,
		expiresIn: 300,
	}
}

/**
 * 删除云存档并 best-effort 清理七牛对象
 */
export async function delete_user_save_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	const id = body.id ? sanitize_id(body.id, 'id') : ''
	const saveKey = body.saveKey || body.save_key ? sanitize_text(body.saveKey || body.save_key, 200, { label: 'saveKey' }) : ''
	if (!id && !saveKey) {
		throw new FcError('请提供存档 id 或 saveKey')
	}

	const { rows } = id
		? await db.query('DELETE FROM fc_user_save WHERE id = $1 AND user_id = $2 RETURNING storage_key, thumb_key', [id, userId])
		: await db.query('DELETE FROM fc_user_save WHERE save_key = $1 AND user_id = $2 RETURNING storage_key, thumb_key', [saveKey, userId])

	if (!rows?.length) {
		throw new FcError('云存档不存在或无权删除')
	}
	const { storage_key, thumb_key } = rows[0]
	if (storage_key) provider.deleteFile(FC_SAVE_BUCKET, storage_key).catch(() => {})
	if (thumb_key) provider.deleteFile(FC_SAVE_BUCKET, thumb_key).catch(() => {})

	const quota = await read_user_quota_async(userId)
	return {
		deleted: true,
		quota: {
			count: quota.count,
			maxCount: MAX_SAVES_PER_USER,
			usedBytes: quota.usedBytes,
			maxBytes: MAX_TOTAL_BYTES_PER_USER,
			maxFileBytes: MAX_SAVE_FILE_SIZE,
		},
	}
}
