import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone.js'
import utc from 'dayjs/plugin/utc.js'

import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_rows, sanitize_id, sanitize_int, sanitize_text } from './common.js'

dayjs.extend(utc)
dayjs.extend(timezone)

const MAX_FAVORITES_BATCH = 200
const MAX_HISTORY_BATCH = 100
const KEY_CODE_RE = /^[a-zA-Z0-9_]{1,24}$/
const USER_ID_RE = /^[a-zA-Z0-9_-]{1,40}$/
const ALLOWED_GAMEPAD_KEYS = ['up', 'down', 'left', 'right', 'select', 'start', 'b', 'a', 'y', 'x']
const ALLOWED_HOTKEYS = ['pause', 'quickSave', 'quickLoad', 'fullscreen']
const ALLOWED_ASPECTS = new Set(['6:5', '4:3', 'fill'])
const ALLOWED_SHADERS = new Set(['none', 'sharp-bilinear', 'bilinear', 'xbrz', 'zfast-crt', 'crt-easymode'])
const ALLOWED_PALETTES = new Set([
	'default',
	'sony-cxa2025as-us',
	'smooth-fbx',
	'composite-direct-fbx',
	'pvm-style-d93-fbx',
	'nintendo-vc',
	'rgb',
	'yuv-v3',
])

const SYNC_RATE_WINDOW_MS = 60 * 1000
const SYNC_MAX_PER_MINUTE = 60
const syncRateMap = new Map()

function check_rate_limit(scope, key, max = SYNC_MAX_PER_MINUTE) {
	const now = Date.now()
	if (syncRateMap.size > 5000) {
		for (const [k, rec] of syncRateMap.entries()) {
			if (now - rec.start > SYNC_RATE_WINDOW_MS * 2) syncRateMap.delete(k)
		}
	}
	const mapKey = `${scope}:${key}`
	const rec = syncRateMap.get(mapKey)
	if (!rec || now - rec.start > SYNC_RATE_WINDOW_MS) {
		syncRateMap.set(mapKey, { start: now, count: 1 })
		return true
	}
	if (rec.count >= max) return false
	rec.count++
	return true
}

export function sanitize_user_id(userId) {
	const s = String(userId ?? '').trim()
	if (!s || !USER_ID_RE.test(s)) {
		throw new FcError('登录身份无效，请重新登录')
	}
	return s
}

/**
 * 归一化客户端传入时间戳为北京墙钟 YYYY-MM-DD HH:mm:ss（拒收/钳制异常未来时间）
 */
function normalize_beijing_time(val) {
	const now = dayjs().tz('Asia/Shanghai')
	if (val === undefined || val === null || val === '') return now.format('YYYY-MM-DD HH:mm:ss')

	let parsed
	if (typeof val === 'number' || /^\d{10,13}$/.test(String(val).trim())) {
		const num = Number(val)
		if (!Number.isFinite(num) || num <= 0) return now.format('YYYY-MM-DD HH:mm:ss')
		parsed = dayjs(num < 1e12 ? num * 1000 : num).tz('Asia/Shanghai')
	} else {
		const text = String(val).trim()
		if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(text)) {
			parsed = dayjs.tz(text, 'Asia/Shanghai')
		} else {
			parsed = dayjs(text).tz('Asia/Shanghai')
		}
	}

	if (!parsed.isValid()) return now.format('YYYY-MM-DD HH:mm:ss')
	if (parsed.isAfter(now.add(10, 'minute'))) return now.format('YYYY-MM-DD HH:mm:ss')
	if (parsed.year() < 2020) return now.format('YYYY-MM-DD HH:mm:ss')
	return parsed.format('YYYY-MM-DD HH:mm:ss')
}

function to_epoch_ms(timeStrOrDate) {
	if (!timeStrOrDate) return 0
	if (timeStrOrDate instanceof Date) return timeStrOrDate.getTime()
	const s = String(timeStrOrDate).trim()
	if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) {
		const d = dayjs.tz(s, 'Asia/Shanghai')
		return d.isValid() ? d.valueOf() : 0
	}
	const d = dayjs(s)
	return d.isValid() ? d.valueOf() : 0
}

/**
 * 校验键位/播放器设置白名单，拒收未知顶层键或非法键码
 */
export function sanitize_player_settings(raw) {
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
		throw new FcError('设置数据必须为对象')
	}
	const allowedTop = new Set(['turboDelay', 'muted', 'keysP1', 'keysP2', 'hotkeys', 'display'])
	for (const k of Object.keys(raw)) {
		if (!allowedTop.has(k)) {
			throw new FcError(`设置包含不支持的字段: ${k}`)
		}
	}

	const out = {
		turboDelay: sanitize_int(raw.turboDelay, { defaultVal: 3, min: 1, max: 15, label: '连发触发间隔' }),
		muted: Boolean(raw.muted),
	}

	for (const group of ['keysP1', 'keysP2']) {
		if (raw[group] !== undefined) {
			if (!raw[group] || typeof raw[group] !== 'object' || Array.isArray(raw[group])) {
				throw new FcError(`${group} 必须为对象`)
			}
			const cleanMap = {}
			for (const [key, val] of Object.entries(raw[group])) {
				if (!ALLOWED_GAMEPAD_KEYS.includes(key)) throw new FcError(`不支持的键位项: ${group}.${key}`)
				const code = String(val ?? '').trim()
				if (!KEY_CODE_RE.test(code)) throw new FcError(`无效物理键码: ${group}.${key}`)
				cleanMap[key] = code
			}
			out[group] = cleanMap
		}
	}

	if (raw.hotkeys !== undefined) {
		if (!raw.hotkeys || typeof raw.hotkeys !== 'object' || Array.isArray(raw.hotkeys)) {
			throw new FcError('hotkeys 必须为对象')
		}
		const cleanHotkeys = {}
		for (const [key, val] of Object.entries(raw.hotkeys)) {
			if (!ALLOWED_HOTKEYS.includes(key)) throw new FcError(`不支持的快捷键项: ${key}`)
			const code = String(val ?? '').trim()
			if (!KEY_CODE_RE.test(code)) throw new FcError(`无效快捷键码: ${key}`)
			cleanHotkeys[key] = code
		}
		out.hotkeys = cleanHotkeys
	}

	if (raw.display !== undefined) {
		if (!raw.display || typeof raw.display !== 'object' || Array.isArray(raw.display)) {
			throw new FcError('display 必须为对象')
		}
		const allowedDisplay = new Set(['aspect', 'shader', 'palette', 'pixelated', 'crt'])
		for (const k of Object.keys(raw.display)) {
			if (!allowedDisplay.has(k)) throw new FcError(`不支持的显示设置项: display.${k}`)
		}
		const aspect = raw.display.aspect !== undefined ? String(raw.display.aspect).trim() : '6:5'
		if (!ALLOWED_ASPECTS.has(aspect)) throw new FcError(`不支持的画幅比例: ${aspect}`)
		const shader = raw.display.shader !== undefined ? String(raw.display.shader).trim() : 'none'
		if (!ALLOWED_SHADERS.has(shader)) throw new FcError(`不支持的渲染滤镜: ${shader}`)
		const palette = raw.display.palette !== undefined ? String(raw.display.palette).trim() : 'default'
		if (!ALLOWED_PALETTES.has(palette)) throw new FcError(`不支持的调色板: ${palette}`)
		out.display = {
			aspect,
			shader,
			palette,
			pixelated: raw.display.pixelated !== false,
			crt: Boolean(raw.display.crt),
		}
	}

	return out
}

async function read_valid_game_id_set_async(gameIds = []) {
	if (!gameIds.length) return new Set()
	const uniqueIds = [...new Set(gameIds)]
	const { rows } = await db.query('SELECT id FROM fc_game WHERE id = ANY($1) AND delete_time IS NULL', [uniqueIds])
	return new Set((rows || []).map(r => r.id))
}

async function read_user_favorites_async(userId) {
	const { rows } = await db.query(
		`SELECT f.game_id, f.favorited_at, g.name, p.code AS platform_code,
		        COALESCE((
		          SELECT a.url FROM fc_game_asset ga
		          JOIN fc_asset a ON ga.asset_id = a.id
		          WHERE ga.game_id = g.id AND ga.usage = 'cover' AND a.status <> 'deleted'
		          ORDER BY ga.is_default DESC, ga.sort ASC
		          LIMIT 1
		        ), '') AS cover
		 FROM fc_user_favorite f
		 JOIN fc_game g ON f.game_id = g.id AND g.delete_time IS NULL
		 JOIN fc_platform p ON g.platform_id = p.id
		 WHERE f.user_id = $1
		 ORDER BY f.favorited_at DESC`,
		[userId],
	)
	return format_rows(rows).map(r => ({
		game_id: r.game_id,
		name: r.name || '',
		cover: r.cover || '',
		platform_code: r.platform_code || 'nes',
		favorited_at: to_epoch_ms(r.favorited_at),
	}))
}

async function read_user_history_async(userId) {
	const { rows } = await db.query(
		`SELECT h.game_id, h.rom_id, h.rom_label, h.play_count, h.total_duration_sec, h.last_played_at,
		        g.name, p.code AS platform_code,
		        COALESCE((
		          SELECT a.url FROM fc_game_asset ga
		          JOIN fc_asset a ON ga.asset_id = a.id
		          WHERE ga.game_id = g.id AND ga.usage = 'cover' AND a.status <> 'deleted'
		          ORDER BY ga.is_default DESC, ga.sort ASC
		          LIMIT 1
		        ), '') AS cover
		 FROM fc_user_history h
		 JOIN fc_game g ON h.game_id = g.id AND g.delete_time IS NULL
		 JOIN fc_platform p ON g.platform_id = p.id
		 WHERE h.user_id = $1
		 ORDER BY h.last_played_at DESC
		 LIMIT 100`,
		[userId],
	)
	return format_rows(rows).map(r => ({
		game_id: r.game_id,
		name: r.name || '',
		cover: r.cover || '',
		platform_code: r.platform_code || 'nes',
		rom_id: r.rom_id || '',
		rom_label: r.rom_label || '',
		play_count: Number(r.play_count) || 1,
		total_duration_sec: Number(r.total_duration_sec) || 0,
		last_played_at: to_epoch_ms(r.last_played_at),
	}))
}

async function read_user_setting_async(userId) {
	const { rows } = await db.query('SELECT settings, update_time FROM fc_user_setting WHERE user_id = $1', [userId])
	if (!rows?.length) return null
	return {
		settings: rows[0].settings || null,
		updated_at: to_epoch_ms(rows[0].update_time),
	}
}

/**
 * 批量幂等同步收藏与最近游玩，并返回云端最新全集与键位设置
 */
export async function user_sync_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	if (!check_rate_limit('sync', userId, SYNC_MAX_PER_MINUTE)) {
		throw new FcError('云同步请求过于频繁，请稍后再试')
	}

	const rawFavs = Array.isArray(body.favorites) ? body.favorites : []
	const rawHist = Array.isArray(body.history) ? body.history : []
	if (rawFavs.length > MAX_FAVORITES_BATCH) {
		throw new FcError(`单次收藏同步最多 ${MAX_FAVORITES_BATCH} 条`)
	}
	if (rawHist.length > MAX_HISTORY_BATCH) {
		throw new FcError(`单次历史同步最多 ${MAX_HISTORY_BATCH} 条`)
	}

	const parsedFavs = []
	for (const item of rawFavs) {
		if (!item || typeof item !== 'object') continue
		const gameId = sanitize_id(item.game_id || item.gameId, 'gameId')
		parsedFavs.push({
			gameId,
			favoritedAt: normalize_beijing_time(item.favorited_at ?? item.favoritedAt),
		})
	}

	const parsedHist = []
	for (const item of rawHist) {
		if (!item || typeof item !== 'object') continue
		const gameId = sanitize_id(item.game_id || item.gameId, 'gameId')
		const rawRomId = String(item.rom_id ?? item.romId ?? '').trim()
		const romId = rawRomId ? sanitize_id(rawRomId, 'romId') : ''
		parsedHist.push({
			gameId,
			romId,
			romLabel: sanitize_text(item.rom_label ?? item.romLabel, 80, { label: 'ROM 版本' }),
			playCount: sanitize_int(item.play_count ?? item.playCount, { defaultVal: 1, min: 1, max: 100000, label: '游玩次数' }),
			lastPlayedAt: normalize_beijing_time(item.last_played_at ?? item.lastPlayedAt),
		})
	}

	const candidateIds = [...parsedFavs.map(x => x.gameId), ...parsedHist.map(x => x.gameId)]
	const validIds = await read_valid_game_id_set_async(candidateIds)

	for (const fav of parsedFavs) {
		if (!validIds.has(fav.gameId)) continue
		await db.query(
			`INSERT INTO fc_user_favorite (id, user_id, game_id, favorited_at, insert_time)
			 VALUES ($1, $2, $3, $4::timestamp, ${NOW_SQL})
			 ON CONFLICT (user_id, game_id) DO UPDATE SET
			   favorited_at = GREATEST(fc_user_favorite.favorited_at, EXCLUDED.favorited_at)`,
			[base.getId(), userId, fav.gameId, fav.favoritedAt],
		)
	}

	for (const h of parsedHist) {
		if (!validIds.has(h.gameId)) continue
		await db.query(
			`INSERT INTO fc_user_history (id, user_id, game_id, rom_id, rom_label, play_count, total_duration_sec, last_played_at, insert_time, update_time)
			 VALUES ($1, $2, $3, $4, $5, $6, 0, $7::timestamp, ${NOW_SQL}, ${NOW_SQL})
			 ON CONFLICT (user_id, game_id) DO UPDATE SET
			   rom_id = CASE WHEN EXCLUDED.last_played_at >= fc_user_history.last_played_at AND EXCLUDED.rom_id <> '' THEN EXCLUDED.rom_id ELSE fc_user_history.rom_id END,
			   rom_label = CASE WHEN EXCLUDED.last_played_at >= fc_user_history.last_played_at AND EXCLUDED.rom_label <> '' THEN EXCLUDED.rom_label ELSE fc_user_history.rom_label END,
			   play_count = GREATEST(fc_user_history.play_count, EXCLUDED.play_count),
			   last_played_at = GREATEST(fc_user_history.last_played_at, EXCLUDED.last_played_at),
			   update_time = ${NOW_SQL}`,
			[base.getId(), userId, h.gameId, h.romId, h.romLabel, h.playCount, h.lastPlayedAt],
		)
	}

	const [favorites, history, settingRow] = await Promise.all([
		read_user_favorites_async(userId),
		read_user_history_async(userId),
		read_user_setting_async(userId),
	])

	return {
		favorites,
		history,
		settings: settingRow?.settings || null,
		settingsUpdatedAt: settingRow?.updated_at || 0,
		serverTime: base.getTime(),
	}
}

/**
 * 单独添加/取消收藏（避免批量合并时取消态被旧本地记录回弹）
 */
export async function user_favorite_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	if (!check_rate_limit('fav', userId, 60)) {
		throw new FcError('收藏操作过于频繁，请稍后再试')
	}

	const gameId = sanitize_id(body.gameId || body.game_id, 'gameId')
	const favorite = Boolean(body.favorite)

	if (!favorite) {
		await db.query('DELETE FROM fc_user_favorite WHERE user_id = $1 AND game_id = $2', [userId, gameId])
		return { gameId, favorite: false }
	}

	const validIds = await read_valid_game_id_set_async([gameId])
	if (!validIds.has(gameId)) {
		throw new FcError('游戏不存在或已删除')
	}

	await db.query(
		`INSERT INTO fc_user_favorite (id, user_id, game_id, favorited_at, insert_time)
		 VALUES ($1, $2, $3, ${NOW_SQL}, ${NOW_SQL})
		 ON CONFLICT (user_id, game_id) DO UPDATE SET favorited_at = ${NOW_SQL}`,
		[base.getId(), userId, gameId],
	)
	return { gameId, favorite: true }
}

/**
 * 移除单条云端最近游玩
 */
export async function user_history_remove_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	const gameId = sanitize_id(body.gameId || body.game_id, 'gameId')
	await db.query('DELETE FROM fc_user_history WHERE user_id = $1 AND game_id = $2', [userId, gameId])
	return { gameId, removed: true }
}

/**
 * 清空当前用户的云端最近游玩
 */
export async function user_history_clear_async({ userId: rawUid } = {}) {
	const userId = sanitize_user_id(rawUid)
	await db.query('DELETE FROM fc_user_history WHERE user_id = $1', [userId])
	return { cleared: true }
}

/**
 * 保存当前用户的播放器设置（独立白名单校验）
 */
export async function user_setting_save_async({ userId: rawUid, body = {} } = {}) {
	const userId = sanitize_user_id(rawUid)
	if (!check_rate_limit('setting', userId, 30)) {
		throw new FcError('设置保存过于频繁，请稍后再试')
	}

	const settings = sanitize_player_settings(body.settings ?? body)
	await db.query(
		`INSERT INTO fc_user_setting (user_id, settings, insert_time, update_time)
		 VALUES ($1, $2::jsonb, ${NOW_SQL}, ${NOW_SQL})
		 ON CONFLICT (user_id) DO UPDATE SET
		   settings = EXCLUDED.settings,
		   update_time = ${NOW_SQL}`,
		[userId, JSON.stringify(settings)],
	)
	return { settings, serverTime: base.getTime() }
}
