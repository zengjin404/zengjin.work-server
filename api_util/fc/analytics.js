import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone.js'
import utc from 'dayjs/plugin/utc.js'

import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_rows, sanitize_id, sanitize_int, sanitize_text } from './common.js'

dayjs.extend(utc)
dayjs.extend(timezone)

const TODAY_SQL = "(NOW() AT TIME ZONE 'Asia/Shanghai')::date"

export const ALLOWED_EVENT_TYPES = new Set([
	'portal_view',
	'category_view',
	'game_view',
	'game_play',
	'search',
	'search_empty',
	'favorite_add',
	'save_create',
	'cloud_sync',
])

const MAX_EVENTS_BATCH = 30
const EVENT_RATE_WINDOW_MS = 60 * 1000
const EVENT_MAX_IP_PER_MINUTE = 60
const SESSION_MAX_IP_PER_MINUTE = 60
const eventRateMap = new Map()
const ANALYTICS_CACHE_TTL_MS = 30 * 1000
const analyticsCache = new Map()

export function get_client_ip(req) {
	const forwarded = req?.headers?.['x-forwarded-for'] || req?.headers?.['x-real-ip'] || ''
	const first = String(forwarded).split(',')[0].trim()
	return first || req?.socket?.remoteAddress || 'unknown'
}

function check_ip_rate(scope, req, max) {
	const now = Date.now()
	if (eventRateMap.size > 5000) {
		for (const [k, rec] of eventRateMap.entries()) {
			if (now - rec.start > EVENT_RATE_WINDOW_MS * 2) eventRateMap.delete(k)
		}
	}
	const key = `${scope}:${get_client_ip(req)}`
	const rec = eventRateMap.get(key)
	if (!rec || now - rec.start > EVENT_RATE_WINDOW_MS) {
		eventRateMap.set(key, { start: now, count: 1 })
		return true
	}
	if (rec.count >= max) return false
	rec.count++
	return true
}

function normalize_event_object_id(type, rawVal) {
	const s = String(rawVal ?? '').trim()
	if (!s) return ''
	if (type === 'search' || type === 'search_empty') {
		return s.toLowerCase().replace(/\s+/g, ' ').slice(0, 40)
	}
	return s.replace(/[^a-zA-Z0-9_:-]/g, '').slice(0, 64)
}

function normalize_date_str(val, fallback) {
	if (!val) return fallback
	const s = String(val).trim()
	if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
		throw new FcError('日期格式必须为 YYYY-MM-DD')
	}
	return s
}

function build_date_series(startDate, endDate) {
	const out = []
	let cur = dayjs(startDate)
	const end = dayjs(endDate)
	while (!cur.isAfter(end) && out.length < 95) {
		out.push(cur.format('YYYY-MM-DD'))
		cur = cur.add(1, 'day')
	}
	return out
}

/**
 * 累加一条日聚合统计（供 stats.js / analytics.js 内部复用，best-effort）
 */
export async function bump_fc_daily_stat_async(eventType, objectId = '', { countDelta = 1, extraDelta = 0 } = {}) {
	if (!ALLOWED_EVENT_TYPES.has(eventType)) return
	const obj = normalize_event_object_id(eventType, objectId)
	await db.query(
		`INSERT INTO fc_stats_daily (stat_date, event_type, object_id, count, extra_num, update_time)
		 VALUES (${TODAY_SQL}, $1, $2, $3, $4, ${NOW_SQL})
		 ON CONFLICT (stat_date, event_type, object_id) DO UPDATE SET
		   count = fc_stats_daily.count + EXCLUDED.count,
		   extra_num = fc_stats_daily.extra_num + EXCLUDED.extra_num,
		   update_time = ${NOW_SQL}`,
		[eventType, obj, countDelta, extraDelta],
	)
}

/**
 * 批量记录前台聚合事件（同请求重复键合并一次 UPSERT）
 */
export async function record_stats_events_async({ req = null, body = {} } = {}) {
	if (!check_ip_rate('events', req, EVENT_MAX_IP_PER_MINUTE)) {
		throw new FcError('统计上报过于频繁，请稍后再试')
	}

	const rawEvents = Array.isArray(body.events) ? body.events : []
	if (!rawEvents.length) return { count: 0 }
	if (rawEvents.length > MAX_EVENTS_BATCH) {
		throw new FcError(`单批事件最多 ${MAX_EVENTS_BATCH} 条`)
	}

	const agg = new Map()
	for (const ev of rawEvents) {
		if (!ev || typeof ev !== 'object') continue
		const type = String(ev.type || ev.eventType || '').trim()
		if (!ALLOWED_EVENT_TYPES.has(type)) {
			throw new FcError(`不支持的事件类型: ${type || '空'}`)
		}
		const objId = normalize_event_object_id(type, ev.objectId ?? ev.object_id ?? '')
		const extra = Math.max(0, Math.min(86400, Number(ev.extraNum ?? ev.extra_num ?? 0) || 0))
		const key = `${type}|${objId}`
		const prev = agg.get(key) || { type, objId, count: 0, extra: 0 }
		prev.count += 1
		prev.extra += Math.round(extra)
		agg.set(key, prev)
	}

	for (const item of agg.values()) {
		await bump_fc_daily_stat_async(item.type, item.objId, {
			countDelta: item.count,
			extraDelta: item.extra,
		})
	}
	return { count: rawEvents.length }
}

/**
 * 幂等写入/更新一次游玩会话明细（用于时长、活跃玩家、登录/游客占比与时段分析）
 */
export async function record_play_session_async({ req = null, body = {}, user = null } = {}) {
	if (!check_ip_rate('session', req, SESSION_MAX_IP_PER_MINUTE)) {
		throw new FcError('会话上报过于频繁，请稍后再试')
	}

	const requestId = String(body.requestId ?? body.request_id ?? '').trim()
	if (!requestId || !/^[a-zA-Z0-9_-]{6,64}$/.test(requestId)) {
		throw new FcError('requestId 参数无效')
	}

	const gameId = sanitize_id(body.gameId || body.game_id, 'gameId')
	const rawRomId = String(body.romId ?? body.rom_id ?? '').trim()
	const romId = rawRomId ? sanitize_id(rawRomId, 'romId') : ''
	const platformCode = String(body.platformCode ?? body.platform_code ?? 'nes')
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9_-]/g, '')
		.slice(0, 32) || 'nes'
	const visitorId = String(body.visitorId ?? body.visitor_id ?? '')
		.trim()
		.replace(/[^a-zA-Z0-9_-]/g, '')
		.slice(0, 64)
	const deviceType = String(body.deviceType ?? body.device_type ?? 'pc').trim().toLowerCase() === 'mob' ? 'mob' : 'pc'
	const durationSec = sanitize_int(body.durationSec ?? body.duration_sec, {
		defaultVal: 0,
		min: 0,
		max: 86400,
		label: '游玩时长',
	})
	const saveCount = sanitize_int(body.saveCount ?? body.save_count, {
		defaultVal: 0,
		min: 0,
		max: 1000,
		label: '存档次数',
	})

	// 仅信任服务端 JWT 解析出的身份，请求体传 userId 一律忽略
	const userId = user?.userId ? String(user.userId).trim() : null

	const prevRes = await db.query('SELECT id, duration_sec FROM fc_play_session WHERE request_id = $1 LIMIT 1', [requestId])
	const prevDuration = prevRes.rows?.length ? Number(prevRes.rows[0].duration_sec) || 0 : 0
	const isNew = !prevRes.rows?.length

	if (isNew) {
		const { rows: gameRows } = await db.query("SELECT id FROM fc_game WHERE id = $1 AND status = 'published' AND delete_time IS NULL", [gameId])
		if (!gameRows.length) {
			throw new FcError('游戏不存在或未发布')
		}
		await db.query(
			`INSERT INTO fc_play_session
				(id, request_id, user_id, visitor_id, game_id, rom_id, platform_code, duration_sec, save_count, device_type, started_at, ended_at, insert_time)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, ${NOW_SQL}, ${NOW_SQL}, ${NOW_SQL})
			 ON CONFLICT (request_id) DO UPDATE SET
			   user_id = COALESCE(fc_play_session.user_id, EXCLUDED.user_id),
			   duration_sec = GREATEST(fc_play_session.duration_sec, EXCLUDED.duration_sec),
			   save_count = GREATEST(fc_play_session.save_count, EXCLUDED.save_count),
			   ended_at = ${NOW_SQL}`,
			[base.getId(), requestId, userId, visitorId, gameId, romId, platformCode, durationSec, saveCount, deviceType],
		)
	} else {
		await db.query(
			`UPDATE fc_play_session
			 SET user_id = COALESCE(user_id, $1),
			     duration_sec = GREATEST(duration_sec, $2),
			     save_count = GREATEST(save_count, $3),
			     ended_at = ${NOW_SQL}
			 WHERE request_id = $4`,
			[userId, durationSec, saveCount, requestId],
		)
	}

	const durationDelta = Math.max(0, durationSec - prevDuration)
	if (userId && (isNew || durationDelta > 0)) {
		// 同步累加游玩时长到用户云端历史记录；play_count 由前端历史记录 + userSync 单一计次，避免新会话重复 +1
		await db
			.query(
				`INSERT INTO fc_user_history (id, user_id, game_id, rom_id, rom_label, play_count, total_duration_sec, last_played_at, insert_time, update_time)
				 VALUES ($1, $2, $3, $4, '', 1, $5, ${NOW_SQL}, ${NOW_SQL}, ${NOW_SQL})
				 ON CONFLICT (user_id, game_id) DO UPDATE SET
				   total_duration_sec = fc_user_history.total_duration_sec + $5,
				   last_played_at = ${NOW_SQL},
				   update_time = ${NOW_SQL}`,
				[base.getId(), userId, gameId, romId, durationDelta],
			)
			.catch(() => {})
	}

	return {
		saved: true,
		repeated: !isNew,
		durationSec: Math.max(prevDuration, durationSec),
	}
}

/**
 * 后台数据分析看板聚合接口（requireAdmin）
 */
export async function admin_analytics_async({ query = {} } = {}) {
	const today = dayjs().tz('Asia/Shanghai').format('YYYY-MM-DD')
	const defaultStart = dayjs().tz('Asia/Shanghai').subtract(6, 'day').format('YYYY-MM-DD')
	const startDate = normalize_date_str(query.startDate, defaultStart)
	const endDate = normalize_date_str(query.endDate, today)

	if (dayjs(startDate).isAfter(dayjs(endDate))) {
		throw new FcError('开始日期不能晚于结束日期')
	}
	if (dayjs(endDate).diff(dayjs(startDate), 'day') > 90) {
		throw new FcError('单次查询时间跨度不能超过 90 天')
	}

	const cacheKey = `${startDate}:${endDate}`
	const forceRefresh = String(query.refresh || '') === '1'
	if (!forceRefresh && !process.env.VITEST) {
		const hit = analyticsCache.get(cacheKey)
		if (hit && Date.now() - hit.at < ANALYTICS_CACHE_TTL_MS) {
			return hit.data
		}
	}

	const startTs = `${startDate} 00:00:00`
	const endTs = `${endDate} 23:59:59`

	const [
		sessionKpiRes,
		statsKpiRes,
		dailyStatsRes,
		dailySessionRes,
		hourlyRes,
		categoryRes,
		topGameViewsRes,
		topGamePlaysRes,
		topGameFavsRes,
		searchRes,
		emptySearchRes,
		cloudSummaryRes,
		topStorageUsersRes,
	] = await Promise.all([
		db.query(
			`SELECT
				COUNT(*)::int AS session_count,
				COUNT(DISTINCT user_id) FILTER (WHERE user_id IS NOT NULL)::int AS active_users,
				COUNT(DISTINCT visitor_id) FILTER (WHERE user_id IS NULL AND visitor_id <> '')::int AS active_guests,
				COUNT(*) FILTER (WHERE user_id IS NOT NULL)::int AS user_sessions,
				COUNT(*) FILTER (WHERE user_id IS NULL)::int AS guest_sessions,
				COALESCE(SUM(duration_sec), 0)::bigint AS total_duration_sec,
				COALESCE(AVG(duration_sec) FILTER (WHERE duration_sec > 0), 0)::numeric(10,1) AS avg_duration_sec,
				COALESCE(SUM(save_count), 0)::bigint AS session_saves
			 FROM fc_play_session
			 WHERE started_at BETWEEN $1::timestamp AND $2::timestamp`,
			[startTs, endTs],
		),
		db.query(
			`SELECT event_type, COALESCE(SUM(count), 0)::bigint AS total
			 FROM fc_stats_daily
			 WHERE stat_date BETWEEN $1::date AND $2::date
			 GROUP BY event_type`,
			[startDate, endDate],
		),
		db.query(
			`SELECT stat_date::text AS day, event_type, COALESCE(SUM(count), 0)::bigint AS total
			 FROM fc_stats_daily
			 WHERE stat_date BETWEEN $1::date AND $2::date
			 GROUP BY stat_date, event_type
			 ORDER BY stat_date ASC`,
			[startDate, endDate],
		),
		db.query(
			`SELECT started_at::date::text AS day,
			        COUNT(*)::int AS sessions,
			        COALESCE(SUM(duration_sec), 0)::bigint AS duration_sec
			 FROM fc_play_session
			 WHERE started_at BETWEEN $1::timestamp AND $2::timestamp
			 GROUP BY started_at::date
			 ORDER BY day ASC`,
			[startTs, endTs],
		),
		db.query(
			`SELECT EXTRACT(HOUR FROM started_at)::int AS hour, COUNT(*)::int AS sessions
			 FROM fc_play_session
			 WHERE started_at BETWEEN $1::timestamp AND $2::timestamp
			 GROUP BY hour
			 ORDER BY hour ASC`,
			[startTs, endTs],
		),
		db.query(
			`SELECT s.object_id AS category_slug,
			        COALESCE(c.name, s.object_id) AS name,
			        COALESCE(SUM(s.count), 0)::bigint AS views
			 FROM fc_stats_daily s
			 LEFT JOIN fc_category c ON c.slug = s.object_id OR c.id = s.object_id
			 WHERE s.stat_date BETWEEN $1::date AND $2::date
			   AND s.event_type = 'category_view'
			   AND s.object_id <> ''
			 GROUP BY s.object_id, c.name
			 ORDER BY views DESC
			 LIMIT 12`,
			[startDate, endDate],
		),
		db.query(
			`SELECT object_id AS game_id, COALESCE(SUM(count), 0)::bigint AS views
			 FROM fc_stats_daily
			 WHERE stat_date BETWEEN $1::date AND $2::date
			   AND event_type = 'game_view'
			   AND object_id <> ''
			 GROUP BY object_id
			 ORDER BY views DESC
			 LIMIT 50`,
			[startDate, endDate],
		),
		db.query(
			`SELECT game_id,
			        COUNT(*)::int AS sessions,
			        COALESCE(SUM(duration_sec), 0)::bigint AS duration_sec,
			        COALESCE(AVG(duration_sec) FILTER (WHERE duration_sec > 0), 0)::numeric(10,1) AS avg_duration_sec
			 FROM fc_play_session
			 WHERE started_at BETWEEN $1::timestamp AND $2::timestamp
			 GROUP BY game_id
			 ORDER BY sessions DESC, duration_sec DESC
			 LIMIT 30`,
			[startTs, endTs],
		),
		db.query(
			`SELECT game_id, COUNT(*)::int AS fav_count
			 FROM fc_user_favorite
			 WHERE favorited_at BETWEEN $1::timestamp AND $2::timestamp
			 GROUP BY game_id`,
			[startTs, endTs],
		),
		db.query(
			`SELECT object_id AS keyword, COALESCE(SUM(count), 0)::bigint AS total
			 FROM fc_stats_daily
			 WHERE stat_date BETWEEN $1::date AND $2::date
			   AND event_type = 'search'
			   AND object_id <> ''
			 GROUP BY object_id
			 ORDER BY total DESC
			 LIMIT 20`,
			[startDate, endDate],
		),
		db.query(
			`SELECT object_id AS keyword, COALESCE(SUM(count), 0)::bigint AS total
			 FROM fc_stats_daily
			 WHERE stat_date BETWEEN $1::date AND $2::date
			   AND event_type = 'search_empty'
			   AND object_id <> ''
			 GROUP BY object_id
			 ORDER BY total DESC
			 LIMIT 20`,
			[startDate, endDate],
		),
		db.query(
			`SELECT
				(SELECT COUNT(*)::int FROM fc_user_save) AS save_count,
				(SELECT COUNT(DISTINCT user_id)::int FROM fc_user_save) AS save_users,
				(SELECT COALESCE(SUM(file_size + thumb_size), 0)::bigint FROM fc_user_save) AS save_bytes,
				(SELECT COUNT(*)::int FROM fc_user_favorite) AS favorite_total,
				(SELECT COUNT(DISTINCT user_id)::int FROM fc_user_favorite) AS favorite_users,
				(SELECT COUNT(*)::int FROM fc_user_history) AS history_total,
				(SELECT COUNT(*)::int FROM fc_user_setting) AS setting_users`,
		),
		db
			.query(
				`SELECT s.user_id,
				        COALESCE(u.nickname, u.username, s.user_id) AS display_name,
				        COALESCE(u.username, '') AS username,
				        COUNT(*)::int AS save_count,
				        COALESCE(SUM(s.file_size + s.thumb_size), 0)::bigint AS used_bytes
				 FROM fc_user_save s
				 LEFT JOIN base_user u ON u.id = s.user_id
				 GROUP BY s.user_id, u.nickname, u.username
				 ORDER BY used_bytes DESC, save_count DESC
				 LIMIT 10`,
			)
			.catch(() => ({ rows: [] })),
	])

	const eventTotals = {}
	for (const r of statsKpiRes.rows || []) {
		eventTotals[r.event_type] = Number(r.total) || 0
	}

	const sk = sessionKpiRes.rows?.[0] || {}
	const cs = cloudSummaryRes.rows?.[0] || {}

	// 汇总每日趋势并补齐零值日期
	const days = build_date_series(startDate, endDate)
	const dayStatsMap = new Map()
	for (const r of dailyStatsRes.rows || []) {
		if (!dayStatsMap.has(r.day)) dayStatsMap.set(r.day, {})
		dayStatsMap.get(r.day)[r.event_type] = Number(r.total) || 0
	}
	const daySessionMap = new Map((dailySessionRes.rows || []).map(r => [r.day, { sessions: Number(r.sessions) || 0, duration_sec: Number(r.duration_sec) || 0 }]))

	const trend = days.map(day => {
		const st = dayStatsMap.get(day) || {}
		const ss = daySessionMap.get(day) || { sessions: 0, duration_sec: 0 }
		return {
			day,
			portal_views: st.portal_view || 0,
			game_views: st.game_view || 0,
			plays: st.game_play || 0,
			sessions: ss.sessions,
			duration_sec: ss.duration_sec,
			searches: st.search || 0,
			favorites: st.favorite_add || 0,
		}
	})

	// 合并热门游戏指标并回填名称
	const viewMap = new Map((topGameViewsRes.rows || []).map(r => [r.game_id, Number(r.views) || 0]))
	const playMap = new Map((topGamePlaysRes.rows || []).map(r => [r.game_id, r]))
	const favMap = new Map((topGameFavsRes.rows || []).map(r => [r.game_id, Number(r.fav_count) || 0]))
	const allGameIds = [...new Set([...viewMap.keys(), ...playMap.keys(), ...favMap.keys()])].slice(0, 50)

	let gameMetaMap = new Map()
	if (allGameIds.length) {
		const gRes = await db.query('SELECT id, name, play_count FROM fc_game WHERE id = ANY($1)', [allGameIds])
		gameMetaMap = new Map((gRes.rows || []).map(r => [r.id, r]))
	}

	const topGames = allGameIds
		.map(gid => {
			const meta = gameMetaMap.get(gid) || {}
			const p = playMap.get(gid) || {}
			const views = viewMap.get(gid) || 0
			const sessions = Number(p.sessions) || 0
			const durationSec = Number(p.duration_sec) || 0
			const avgDurationSec = Number(p.avg_duration_sec) || 0
			const favCount = favMap.get(gid) || 0
			const convRate = views > 0 ? Math.min(100, Math.round((sessions / views) * 1000) / 10) : 0
			return {
				game_id: gid,
				name: meta.name || gid,
				views,
				sessions,
				duration_sec: durationSec,
				avg_duration_sec: avgDurationSec,
				fav_count: favCount,
				conv_rate: convRate,
				total_plays: Number(meta.play_count) || 0,
			}
		})
		.sort((a, b) => b.sessions - a.sessions || b.views - a.views || b.duration_sec - a.duration_sec)
		.slice(0, 20)

	const result = {
		range: { startDate, endDate },
		kpi: {
			portal_views: eventTotals.portal_view || 0,
			game_views: eventTotals.game_view || 0,
			plays: eventTotals.game_play || 0,
			sessions: Number(sk.session_count) || 0,
			active_users: Number(sk.active_users) || 0,
			active_guests: Number(sk.active_guests) || 0,
			total_duration_sec: Number(sk.total_duration_sec) || 0,
			avg_duration_sec: Number(sk.avg_duration_sec) || 0,
			favorites_added: eventTotals.favorite_add || 0,
			searches: eventTotals.search || 0,
			empty_searches: eventTotals.search_empty || 0,
			cloud_saves_created: eventTotals.save_create || 0,
		},
		identitySplit: {
			user_sessions: Number(sk.user_sessions) || 0,
			guest_sessions: Number(sk.guest_sessions) || 0,
		},
		trend,
		hourly: (hourlyRes.rows || []).map(r => ({ hour: Number(r.hour), sessions: Number(r.sessions) || 0 })),
		categoryRank: (categoryRes.rows || []).map(r => ({ slug: r.category_slug, name: r.name, views: Number(r.views) || 0 })),
		topGames,
		topSearches: (searchRes.rows || []).map(r => ({ keyword: r.keyword, count: Number(r.total) || 0 })),
		emptySearches: (emptySearchRes.rows || []).map(r => ({ keyword: r.keyword, count: Number(r.total) || 0 })),
		cloudSummary: {
			save_count: Number(cs.save_count) || 0,
			save_users: Number(cs.save_users) || 0,
			save_bytes: Number(cs.save_bytes) || 0,
			favorite_total: Number(cs.favorite_total) || 0,
			favorite_users: Number(cs.favorite_users) || 0,
			history_total: Number(cs.history_total) || 0,
			setting_users: Number(cs.setting_users) || 0,
		},
		topStorageUsers: (topStorageUsersRes?.rows || []).map(r => ({
			user_id: r.user_id,
			display_name: r.display_name || r.user_id,
			username: r.username || '',
			save_count: Number(r.save_count) || 0,
			used_bytes: Number(r.used_bytes) || 0,
		})),
	}

	if (!process.env.VITEST) {
		if (analyticsCache.size > 30) analyticsCache.clear()
		analyticsCache.set(cacheKey, { at: Date.now(), data: result })
	}
	return result
}
