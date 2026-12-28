import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone.js'
import utc from 'dayjs/plugin/utc.js'

import { EXTRA_APPS } from '#api_util/app_catalog.js'
import db from '#api_util/db.js'

import {
	CLEANUP_BATCH_SIZE,
	CLEANUP_MAX_BATCHES,
	DEFAULT_RETENTION_DAYS,
	MAX_EXPORT_ROWS,
	T_DAILY_STAT,
	T_DEVICE,
	T_IDENTITY,
	T_NOTE,
	T_SESSION,
	T_SETTING,
	T_SITE,
	T_TAG,
	T_VISIT,
	T_VISITOR,
	VISIT_SORT_FIELDS,
} from './constants.js'
import { compute_entity_relations_async } from './identity.js'
import { detect_runtime_platform, normalize_region_bucket } from './parser.js'
import { run_auto_tags_async } from './risk.js'
import {
	PulsePayloadError,
	clamp_int,
	format_shanghai_time,
	normalize_domain,
	sanitize_admin_range,
	sanitize_text,
	split_multi_values,
} from './validation.js'

dayjs.extend(utc)
dayjs.extend(timezone)

/** 限制并发任务数（适配 DB_POOL_MAX=3） */
export async function run_limited(tasks = [], concurrency = 2) {
	const results = new Array(tasks.length)
	let index = 0
	async function worker() {
		while (index < tasks.length) {
			const cur = index++
			results[cur] = await tasks[cur]()
		}
	}
	const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker())
	await Promise.all(workers)
	return results
}

const EXCLUDE_MATCH_SQL = `
	(t.target_type = 'vid' AND t.target_value = v.vid)
	OR (t.target_type = 'did' AND t.target_value = v.did)
	OR (t.target_type = 'fp' AND t.target_value = v.fp)
	OR (t.target_type = 'ip' AND t.target_value = v.ip)
	OR (t.target_type = 'ip_prefix' AND t.target_value = v.ip_prefix)
	OR (t.target_type = 'uid' AND t.target_value = v.uid)
	OR (t.target_type = 'domain' AND t.target_value = v.domain)
`

/** 构造统一访客流水 WHERE 条件（严格参数化；时间范围支持覆盖） */
function build_visit_filters(filters = {}, rangeOverride = null) {
	const range = rangeOverride || sanitize_admin_range(filters)
	const wheres = [`v.created_at >= $1`, `v.created_at <= $2`]
	const binds = [range.startAt.toISOString(), range.endAt.toISOString()]

	const addAny = (col, values) => {
		if (!values.length) return
		binds.push(values)
		wheres.push(`${col} = ANY($${binds.length})`)
	}

	addAny(
		'v.domain',
		split_multi_values(filters.domains || filters.domain)
			.map(normalize_domain)
			.filter(Boolean),
	)
	addAny('v.sub_app', split_multi_values(filters.subApps || filters.sub_app))
	addAny('v.ip', split_multi_values(filters.ips || filters.ip))
	addAny('v.ip_prefix', split_multi_values(filters.ipPrefixes || filters.ip_prefix))
	addAny('v.vid', split_multi_values(filters.vids || filters.vid))
	addAny('v.did', split_multi_values(filters.dids || filters.did))
	addAny('v.sid', split_multi_values(filters.sids || filters.sid))
	addAny('v.fp', split_multi_values(filters.fps || filters.fp))
	addAny('v.uid', split_multi_values(filters.uids || filters.uid))
	addAny(
		'v.ref_domain',
		split_multi_values(filters.refDomains || filters.ref_domain)
			.map(v => (v === '直接访问' ? '' : normalize_domain(v)))
			.filter(v => v !== undefined),
	)

	const regions = split_multi_values(filters.regions || filters.region)
	if (regions.length) {
		const regConds = []
		for (const reg of regions.slice(0, 20)) {
			const clean = sanitize_text(reg, 64)
			if (!clean) continue
			binds.push(`${clean}%`)
			regConds.push(`v.ip_region ILIKE $${binds.length}`)
		}
		if (regConds.length) wheres.push(`(${regConds.join(' OR ')})`)
	}

	const pathKeyword = sanitize_text(filters.pathKeyword || filters.path || filters.keyword || '', 128)
	if (pathKeyword) {
		binds.push(`%${pathKeyword}%`)
		wheres.push(`(v.path ILIKE $${binds.length} OR v.query ILIKE $${binds.length} OR COALESCE(v.extra_json->>'_title', '') ILIKE $${binds.length})`)
	}

	const eventName = sanitize_text(filters.eventName || filters.event_name || '', 64)
	if (eventName) {
		binds.push(eventName)
		wheres.push(
			`(v.extra_json->>'_lastEvent' = $${binds.length} OR EXISTS (
				SELECT 1 FROM jsonb_array_elements(
					CASE WHEN jsonb_typeof(v.extra_json->'_events') = 'array' THEN v.extra_json->'_events' ELSE '[]'::jsonb END
				) e WHERE e->>'name' = $${binds.length}
			))`,
		)
	} else if (filters.hasEvents === true || filters.hasEvents === 'true' || filters.hasEvents === '1') {
		wheres.push(`(v.extra_json ? '_lastEvent' OR jsonb_typeof(v.extra_json->'_events') = 'array')`)
	}

	if (filters.deviceType || filters.device_type) {
		binds.push(sanitize_text(filters.deviceType || filters.device_type, 24))
		wheres.push(`v.device_type = $${binds.length}`)
	}
	if (filters.browser) {
		binds.push(sanitize_text(filters.browser, 64))
		wheres.push(`v.browser = $${binds.length}`)
	}
	if (filters.os) {
		binds.push(sanitize_text(filters.os, 64))
		wheres.push(`v.os = $${binds.length}`)
	}
	if (filters.onlyLoggedIn === true || filters.onlyLoggedIn === 'true' || filters.onlyLoggedIn === '1' || filters.isLoggedIn === '1') {
		wheres.push(`v.uid IS NOT NULL`)
	} else if (filters.isLoggedIn === '0') {
		wheres.push(`v.uid IS NULL`)
	}
	if (filters.hideBots === true || filters.hideBots === 'true' || filters.hideBots === '1' || filters.isBot === '0') {
		wheres.push(`v.is_bot = false`)
	} else if (filters.isBot === '1') {
		wheres.push(`v.is_bot = true`)
	}

	const tagNames = split_multi_values(filters.tags || filters.tag)
	if (tagNames.length) {
		binds.push(tagNames)
		wheres.push(`EXISTS (
			SELECT 1 FROM ${T_TAG} t
			WHERE t.tag_name = ANY($${binds.length})
			  AND (${EXCLUDE_MATCH_SQL})
		)`)
	}

	if (filters.hideExcluded === true || filters.hideExcluded === 'true' || filters.hideExcluded === '1' || filters.hitExclude === '0') {
		wheres.push(`NOT EXISTS (
			SELECT 1 FROM ${T_TAG} t
			WHERE t.is_exclude = true
			  AND (${EXCLUDE_MATCH_SQL})
		)`)
	} else if (filters.hitExclude === '1') {
		wheres.push(`EXISTS (
			SELECT 1 FROM ${T_TAG} t
			WHERE t.is_exclude = true
			  AND (${EXCLUDE_MATCH_SQL})
		)`)
	}

	if (filters.onlySuspected === '1') {
		wheres.push(`EXISTS (
			SELECT 1 FROM ${T_IDENTITY} i
			WHERE i.status = 'suspected'
			  AND (
				(i.feature_type = 'vid' AND i.feature_value = v.vid)
				OR (i.feature_type = 'did' AND i.feature_value = v.did)
				OR (i.feature_type = 'ip' AND i.feature_value = v.ip)
			  )
		)`)
	}

	return { whereSql: wheres.join(' AND '), binds, range }
}

/** 合并归一化后的地域排行（避免同城因运营商/中英文格式分裂成多条） */
function merge_normalized_regions(rows = [], limit = 15) {
	const map = new Map()
	for (const r of rows || []) {
		const bucket = normalize_region_bucket(r?.name || '')
		map.set(bucket, (map.get(bucket) || 0) + (Number(r?.value) || 0))
	}
	return [...map.entries()]
		.map(([name, value]) => ({ name, value }))
		.sort((a, b) => b.value - a.value)
		.slice(0, limit)
}

/** 加载子应用中文标题字典（优先 base_app 表，兜底 EXTRA_APPS） */
async function load_app_titles_map_async() {
	const map = { __root__: '主页面', index: '首页' }
	for (const app of EXTRA_APPS || []) {
		if (app?.name && app?.title) map[app.name] = app.title
	}
	try {
		const { rows } = await db.query(`SELECT name, title FROM base_app WHERE name IS NOT NULL AND title IS NOT NULL LIMIT 300`)
		for (const r of rows || []) {
			if (r.name && r.title) map[String(r.name)] = String(r.title)
		}
	} catch {
		// base_app 不可用时安全降级
	}
	return map
}

function calc_delta_pct(cur, prev) {
	const c = Number(cur) || 0
	const p = Number(prev) || 0
	if (p <= 0) return c > 0 ? 100 : 0
	return Math.round(((c - p) / p) * 1000) / 10
}

/** 数据总览（并发 DB 查询严格 <= 2；含环比 KPI、实时在线、会话跳出率、热点页面与业务事件） */
export async function get_overview_async(query = {}) {
	const { startAt, endAt } = sanitize_admin_range(query)
	const { whereSql, binds } = build_visit_filters(query, { startAt, endAt })

	// 环比上一周期（等时长紧邻前一段）
	const spanMs = Math.max(60 * 1000, endAt.getTime() - startAt.getTime() + 1)
	const prevEndAt = new Date(startAt.getTime() - 1)
	const prevStartAt = new Date(prevEndAt.getTime() - spanMs + 1)
	const prevFilter = build_visit_filters(query, { startAt: prevStartAt, endAt: prevEndAt })

	const canUseRollup =
		!query.onlyLoggedIn &&
		query.onlyLoggedIn !== 'true' &&
		!query.hideExcluded &&
		query.hideExcluded !== 'true' &&
		!query.hideBots &&
		query.hideBots !== 'true'

	let missingRollupDays = []
	if (canUseRollup) {
		const startDay = dayjs(startAt).tz('Asia/Shanghai').format('YYYY-MM-DD')
		const endDay = dayjs(endAt).tz('Asia/Shanghai').format('YYYY-MM-DD')
		const rollupRes = await db.query(
			`SELECT TO_CHAR(stat_date, 'YYYY-MM-DD') AS day
			 FROM ${T_DAILY_STAT}
			 WHERE stat_date >= $1::date AND stat_date <= $2::date
			 GROUP BY 1`,
			[startDay, endDay],
		)
		const covered = new Set((rollupRes.rows || []).map(r => r.day))
		let cur = dayjs(startDay)
		const endD = dayjs(endDay)
		while (cur.isBefore(endD) || cur.isSame(endD, 'day')) {
			const dStr = cur.format('YYYY-MM-DD')
			if (!covered.has(dStr) && dStr !== dayjs().tz('Asia/Shanghai').format('YYYY-MM-DD')) {
				missingRollupDays.push(dStr)
			}
			cur = cur.add(1, 'day')
		}
	}

	// 拆分为 5 组轻量任务，通过 run_limited(..., 2) 严格控制并发 <= 2
	const [kpiRow, prevKpiRow, chartRow, healthRow, extraMeta] = await run_limited(
		[
			async () => {
				const kpiRes = await db.query(
					`WITH matched AS (
						SELECT v.vid, v.did, v.ip, v.fp, v.uid, v.sid, v.visible_ms, v.active_ms, v.is_bot, v.extra_json
						FROM ${T_VISIT} v WHERE ${whereSql}
					),
					sess AS (
						SELECT COALESCE(NULLIF(sid, ''), vid) AS sk, COUNT(*)::int AS cnt
						FROM matched
						GROUP BY 1
					),
					vis AS (
						SELECT
							COUNT(*) FILTER (WHERE pvr.first_seen >= $1::timestamptz AND pvr.first_seen <= $2::timestamptz)::int AS new_visitors,
							COUNT(*) FILTER (WHERE pvr.first_seen < $1::timestamptz)::int AS returning_visitors
						FROM (SELECT DISTINCT vid FROM matched) d
						JOIN ${T_VISITOR} pvr ON pvr.vid = d.vid
					)
					SELECT
						(SELECT COUNT(*)::int FROM matched) AS pv,
						(SELECT COUNT(DISTINCT vid)::int FROM matched) AS uv_vid,
						(SELECT COUNT(DISTINCT NULLIF(did, ''))::int FROM matched) AS uv_did,
						(SELECT COUNT(DISTINCT NULLIF(ip, ''))::int FROM matched) AS uv_ip,
						(SELECT COUNT(DISTINCT NULLIF(fp, ''))::int FROM matched) AS uv_fp,
						(SELECT COUNT(DISTINCT uid)::int FROM matched) AS uv_uid,
						(SELECT COALESCE(AVG(visible_ms) FILTER (WHERE visible_ms > 0), 0)::int FROM matched) AS avg_visible_ms,
						(SELECT COALESCE(AVG(active_ms) FILTER (WHERE active_ms > 0), 0)::int FROM matched) AS avg_active_ms,
						(SELECT COUNT(*) FILTER (WHERE visible_ms > 0)::int FROM matched) AS valid_duration_pv,
						(SELECT COALESCE(SUM(active_ms), 0)::bigint FROM matched) AS total_active_ms,
						(SELECT COUNT(*) FILTER (WHERE is_bot = true)::int FROM matched) AS bot_pv,
						(SELECT COUNT(*) FILTER (WHERE extra_json ? '_lastEvent' OR jsonb_typeof(extra_json->'_events') = 'array')::int FROM matched) AS event_pv,
						(SELECT COUNT(*)::int FROM sess) AS session_count,
						(SELECT COUNT(*) FILTER (WHERE cnt = 1)::int FROM sess) AS bounce_sessions,
						(SELECT new_visitors FROM vis) AS new_visitors,
						(SELECT returning_visitors FROM vis) AS returning_visitors`,
					binds,
				)
				const row = kpiRes.rows?.[0] || {}
				const sessions = Number(row.session_count) || 0
				const bounceSessions = Number(row.bounce_sessions) || 0
				const pv = Number(row.pv) || 0
				return {
					...row,
					bounce_rate: sessions > 0 ? Math.round((bounceSessions / sessions) * 1000) / 10 : 0,
					pages_per_session: sessions > 0 ? Math.round((pv / sessions) * 100) / 100 : 0,
				}
			},
			async () => {
				const [prevRes, onlineRes] = await Promise.all([
					db.query(
						`SELECT
							COUNT(*)::int AS pv,
							COUNT(DISTINCT v.vid)::int AS uv_vid,
							COUNT(DISTINCT NULLIF(v.ip, ''))::int AS uv_ip,
							COUNT(DISTINCT v.uid)::int AS uv_uid,
							COUNT(DISTINCT COALESCE(NULLIF(v.sid, ''), v.vid))::int AS session_count,
							COALESCE(AVG(v.visible_ms) FILTER (WHERE v.visible_ms > 0), 0)::int AS avg_visible_ms,
							COALESCE(SUM(v.active_ms), 0)::bigint AS total_active_ms
						 FROM ${T_VISIT} v WHERE ${prevFilter.whereSql}`,
						prevFilter.binds,
					),
					db.query(
						`SELECT COUNT(DISTINCT vid)::int AS online_5m
						 FROM ${T_VISIT}
						 WHERE updated_at >= NOW() - INTERVAL '5 minutes' AND is_bot = false`,
					),
				])
				return {
					prev: prevRes.rows?.[0] || {},
					online_5m: Number(onlineRes.rows?.[0]?.online_5m) || 0,
				}
			},
			async () => {
				const { rows } = await db.query(
					`WITH base AS (
						SELECT v.created_at, v.sub_app, v.domain, v.path,
							COALESCE(NULLIF(v.extra_json->>'_title', ''), '') AS title,
							COALESCE(NULLIF(v.ref_domain, ''), '直接访问') AS ref_domain,
							v.browser, v.os, v.device_type, v.ip_region, v.vid, v.is_bot, v.extra_json
						FROM ${T_VISIT} v WHERE ${whereSql}
					),
					ev_items AS (
						SELECT COALESCE(e->>'name', '') AS event_name
						FROM base,
						LATERAL jsonb_array_elements(
							CASE WHEN jsonb_typeof(extra_json->'_events') = 'array' THEN extra_json->'_events' ELSE '[]'::jsonb END
						) e
						UNION ALL
						SELECT extra_json->>'_lastEvent' AS event_name
						FROM base
						WHERE (extra_json ? '_lastEvent') AND jsonb_typeof(extra_json->'_events') <> 'array'
					)
					SELECT
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT TO_CHAR((created_at AT TIME ZONE 'Asia/Shanghai')::date, 'YYYY-MM-DD') AS day,
								COUNT(*)::int AS pv, COUNT(DISTINCT vid)::int AS uv_vid,
								COUNT(*) FILTER (WHERE is_bot = true)::int AS bot_pv
							FROM base GROUP BY 1 ORDER BY 1 ASC
						) t) AS trend,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT EXTRACT(HOUR FROM (created_at AT TIME ZONE 'Asia/Shanghai'))::int AS hour, COUNT(*)::int AS pv
							FROM base GROUP BY 1 ORDER BY 1 ASC
						) t) AS hourly,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT EXTRACT(DOW FROM (created_at AT TIME ZONE 'Asia/Shanghai'))::int AS dow,
								EXTRACT(HOUR FROM (created_at AT TIME ZONE 'Asia/Shanghai'))::int AS hour,
								COUNT(*)::int AS pv
							FROM base GROUP BY 1, 2
						) t) AS heatmap,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT sub_app AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 15) t) AS sub_apps,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT domain AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 15) t) AS domains,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ref_domain AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 15) t) AS referrers,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT browser AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 10) t) AS browsers,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT os AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 10) t) AS os,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT device_type AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC) t) AS devices,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ip_region AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 60) t) AS regions,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT sub_app, path, MAX(title) AS title, COUNT(*)::int AS value, COUNT(DISTINCT vid)::int AS uv
							FROM base GROUP BY sub_app, path ORDER BY value DESC LIMIT 12
						) t) AS top_pages,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT event_name AS name, COUNT(*)::int AS value
							FROM ev_items WHERE event_name <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 12
						) t) AS top_events`,
					binds,
				)
				return rows?.[0] || {}
			},
			async () => {
				const { rows } = await db.query(
					`SELECT
						COUNT(*) FILTER (WHERE status = 'unclaimed')::int AS unclaimed_count,
						COUNT(*)::int AS total_sites,
						MAX(last_active_at) AS last_success_at,
						(SELECT value FROM ${T_SETTING} WHERE key = 'last_rollup_result' LIMIT 1) AS last_rollup,
						(SELECT COUNT(*)::int FROM ${T_IDENTITY} WHERE status = 'suspected') AS suspected_identities
					 FROM ${T_SITE}`,
				)
				return rows?.[0] || {}
			},
			async () => {
				const [sitesRes, appTitles] = await Promise.all([
					db.query(
						`SELECT s.id, s.domain, s.alias_name, s.status, s.last_active_at, s.last_sdk_version,
							COALESCE((
								SELECT COUNT(*)::int FROM ${T_VISIT} v
								WHERE v.site_id = s.id AND (v.created_at AT TIME ZONE 'Asia/Shanghai')::date = (NOW() AT TIME ZONE 'Asia/Shanghai')::date
							), 0) AS today_pv
						 FROM ${T_SITE} s ORDER BY s.last_active_at DESC NULLS LAST LIMIT 20`,
					),
					load_app_titles_map_async(),
				])
				return { sites: sitesRes.rows || [], appTitles }
			},
		],
		2,
	)

	const prev = prevKpiRow?.prev || {}
	const kpi = {
		...kpiRow,
		online_5m: prevKpiRow?.online_5m || 0,
		prev: {
			pv: Number(prev.pv) || 0,
			uv_vid: Number(prev.uv_vid) || 0,
			uv_ip: Number(prev.uv_ip) || 0,
			uv_uid: Number(prev.uv_uid) || 0,
			session_count: Number(prev.session_count) || 0,
			avg_visible_ms: Number(prev.avg_visible_ms) || 0,
			total_active_ms: Number(prev.total_active_ms) || 0,
		},
		delta: {
			pv: calc_delta_pct(kpiRow.pv, prev.pv),
			uv_vid: calc_delta_pct(kpiRow.uv_vid, prev.uv_vid),
			uv_ip: calc_delta_pct(kpiRow.uv_ip, prev.uv_ip),
			uv_uid: calc_delta_pct(kpiRow.uv_uid, prev.uv_uid),
			session_count: calc_delta_pct(kpiRow.session_count, prev.session_count),
			avg_visible_ms: calc_delta_pct(kpiRow.avg_visible_ms, prev.avg_visible_ms),
		},
	}

	return {
		kpi,
		missingRollupDays,
		appTitles: extraMeta?.appTitles || {},
		charts: {
			trend: chartRow.trend || [],
			hourly: chartRow.hourly || [],
			heatmap: chartRow.heatmap || [],
			subApps: chartRow.sub_apps || [],
			domains: chartRow.domains || [],
			referrers: chartRow.referrers || [],
			browsers: chartRow.browsers || [],
			os: chartRow.os || [],
			devices: chartRow.devices || [],
			regions: merge_normalized_regions(chartRow.regions || [], 15),
			topPages: chartRow.top_pages || [],
			topEvents: chartRow.top_events || [],
		},
		health: {
			...healthRow,
			last_success_at: format_shanghai_time(healthRow.last_success_at),
			sites: (extraMeta?.sites || []).map(s => ({ ...s, last_active_at: format_shanghai_time(s.last_active_at) })),
		},
	}
}

/** 筛选下拉候选项（域名、子应用含中文名、浏览器、系统、地域、标签、自定义事件） */
export async function get_facets_async(query = {}) {
	const days = clamp_int(query.days ?? 30, 1, 366, 30)
	const since = dayjs().tz('Asia/Shanghai').subtract(days - 1, 'day').startOf('day').toISOString()

	const [sitesRes, visitFacetsRes, tagsRes, appTitles] = await run_limited(
		[
			() => db.query(`SELECT domain, alias_name, status FROM ${T_SITE} ORDER BY (status = 'claimed') DESC, total_visits DESC LIMIT 100`),
			() =>
				db.query(
					`WITH recent AS (
						SELECT sub_app, browser, os, ip_region, extra_json
						FROM ${T_VISIT}
						WHERE created_at >= $1
					),
					ev_names AS (
						SELECT DISTINCT e->>'name' AS name
						FROM recent,
						LATERAL jsonb_array_elements(
							CASE WHEN jsonb_typeof(extra_json->'_events') = 'array' THEN extra_json->'_events' ELSE '[]'::jsonb END
						) e
						UNION
						SELECT DISTINCT extra_json->>'_lastEvent' AS name
						FROM recent
						WHERE extra_json ? '_lastEvent'
					)
					SELECT
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT sub_app AS value, COUNT(*)::int AS count FROM recent GROUP BY 1 ORDER BY 2 DESC LIMIT 80) t) AS sub_apps,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT browser AS value, COUNT(*)::int AS count FROM recent WHERE browser <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 30) t) AS browsers,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT os AS value, COUNT(*)::int AS count FROM recent WHERE os <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 30) t) AS os,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ip_region AS name, COUNT(*)::int AS value FROM recent WHERE ip_region <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 100) t) AS regions,
						(SELECT COALESCE(json_agg(name), '[]'::json) FROM (SELECT name FROM ev_names WHERE COALESCE(name, '') <> '' ORDER BY 1 LIMIT 80) t) AS events`,
					[since],
				),
			() => db.query(`SELECT DISTINCT tag_name, tag_color FROM ${T_TAG} ORDER BY tag_name ASC LIMIT 100`),
			() => load_app_titles_map_async(),
		],
		2,
	)

	const vf = visitFacetsRes.rows?.[0] || {}
	const domains = (sitesRes.rows || []).map(r => ({
		value: r.domain,
		label: r.alias_name && r.alias_name !== r.domain ? `${r.domain}（${r.alias_name}）` : r.domain,
		status: r.status,
	}))
	const subApps = (vf.sub_apps || []).map(r => ({
		value: r.value,
		label: appTitles[r.value] ? `${appTitles[r.value]} (${r.value})` : r.value,
		title: appTitles[r.value] || r.value,
		count: r.count,
	}))
	const regions = merge_normalized_regions(vf.regions || [], 40).map(r => ({ value: r.name, label: r.name, count: r.value }))

	return {
		domains,
		subApps,
		browsers: vf.browsers || [],
		os: vf.os || [],
		regions,
		tags: (tagsRes.rows || []).map(r => ({ value: r.tag_name, label: r.tag_name, color: r.tag_color })),
		events: (vf.events || []).map(name => ({ value: name, label: name })),
		appTitles,
	}
}

/** 访客流水多维分页查询（支持安全排序与按会话聚合视图） */
export async function query_visits_async(query = {}) {
	const { page, size, offset } = sanitize_admin_range(query)
	const { whereSql, binds } = build_visit_filters(query)

	if (query.groupBy === 'session') {
		const [countRes, listRes] = await Promise.all([
			db.query(`SELECT COUNT(DISTINCT COALESCE(NULLIF(v.sid, ''), v.id))::int AS total FROM ${T_VISIT} v WHERE ${whereSql}`, binds),
			db.query(
				`WITH matched AS (
					SELECT v.*, COALESCE(NULLIF(v.sid, ''), v.id) AS session_key
					FROM ${T_VISIT} v
					WHERE ${whereSql}
				),
				grouped AS (
					SELECT
						session_key AS sid,
						MAX(vid) AS vid,
						MAX(did) AS did,
						MAX(uid) AS uid,
						MAX(username_snapshot) AS username_snapshot,
						MAX(domain) AS domain,
						MAX(ip) AS ip,
						MAX(ip_region) AS ip_region,
						MAX(device_type) AS device_type,
						MAX(browser) AS browser,
						MAX(os) AS os,
						BOOL_OR(is_bot) AS is_bot,
						MAX(risk_score)::int AS risk_score,
						COUNT(*)::int AS visit_count,
						COALESCE(SUM(visible_ms), 0)::int AS visible_ms,
						COALESCE(SUM(active_ms), 0)::int AS active_ms,
						COALESCE(MAX(scroll_pct), 0)::int AS scroll_pct,
						COALESCE(SUM(clicks), 0)::int AS clicks,
						MIN(created_at) AS started_at,
						MAX(created_at) AS created_at,
						(ARRAY_AGG(path ORDER BY created_at ASC))[1] AS entry_path,
						(ARRAY_AGG(path ORDER BY created_at DESC))[1] AS exit_path,
						(ARRAY_AGG(sub_app ORDER BY created_at ASC))[1] AS sub_app,
						(ARRAY_AGG(ref_domain ORDER BY created_at ASC))[1] AS ref_domain,
						ARRAY_AGG(DISTINCT sub_app) AS sub_apps,
						COALESCE(SUM(CASE WHEN jsonb_typeof(extra_json->'_events') = 'array' THEN jsonb_array_length(extra_json->'_events') WHEN extra_json ? '_lastEvent' THEN 1 ELSE 0 END), 0)::int AS event_count,
						(
							SELECT json_agg(sub ORDER BY sub.created_at ASC)
							FROM (
								SELECT id, sub_app, path, query, visible_ms, active_ms, scroll_pct, clicks, created_at,
									COALESCE(extra_json->>'_title', '') AS title,
									extra_json
								FROM matched m2
								WHERE m2.session_key = matched.session_key
								ORDER BY m2.created_at ASC
								LIMIT 20
							) sub
						) AS session_visits
					FROM matched
					GROUP BY session_key
				)
				SELECT g.*,
					COALESCE((
						SELECT json_agg(json_build_object('tag_name', t.tag_name, 'tag_color', t.tag_color, 'is_exclude', t.is_exclude))
						FROM ${T_TAG} t
						WHERE (t.target_type = 'vid' AND t.target_value = g.vid)
						   OR (t.target_type = 'did' AND t.target_value = g.did)
						   OR (t.target_type = 'ip' AND t.target_value = g.ip)
						   OR (t.target_type = 'uid' AND t.target_value = g.uid)
						   OR (t.target_type = 'domain' AND t.target_value = g.domain)
					), '[]'::json) AS tags
				FROM grouped g
				ORDER BY g.created_at DESC
				LIMIT $${binds.length + 1} OFFSET $${binds.length + 2}`,
				[...binds, size, offset],
			),
		])

		return {
			total: countRes.rows[0]?.total || 0,
			page,
			size,
			items: (listRes.rows || []).map(r => ({
				...r,
				id: r.sid,
				path: r.entry_path,
				started_at: format_shanghai_time(r.started_at),
				created_at: format_shanghai_time(r.created_at),
				session_visits: Array.isArray(r.session_visits)
					? r.session_visits.map(sv => ({ ...sv, created_at: format_shanghai_time(sv.created_at) }))
					: [],
			})),
		}
	}

	const rawSortBy = sanitize_text(query.sortBy || 'created_at', 32)
	const sortCol = VISIT_SORT_FIELDS.has(rawSortBy) ? rawSortBy : 'created_at'
	const sortDir = String(query.sortOrder || '').toLowerCase() === 'asc' ? 'ASC' : 'DESC'

	const [countRes, listRes] = await Promise.all([
		db.query(`SELECT COUNT(*)::int AS total FROM ${T_VISIT} v WHERE ${whereSql}`, binds),
		db.query(
			`SELECT v.*,
				COALESCE((
					SELECT json_agg(json_build_object('tag_name', t.tag_name, 'tag_color', t.tag_color, 'is_exclude', t.is_exclude))
					FROM ${T_TAG} t
					WHERE ${EXCLUDE_MATCH_SQL}
				), '[]'::json) AS tags
			 FROM ${T_VISIT} v
			 WHERE ${whereSql}
			 ORDER BY v.${sortCol} ${sortDir}, v.created_at DESC
			 LIMIT $${binds.length + 1} OFFSET $${binds.length + 2}`,
			[...binds, size, offset],
		),
	])

	return {
		total: countRes.rows[0]?.total || 0,
		page,
		size,
		items: listRes.rows.map(r => ({
			...r,
			created_at: format_shanghai_time(r.created_at),
			received_at: format_shanghai_time(r.received_at),
			updated_at: format_shanghai_time(r.updated_at),
		})),
	}
}

/** 导出当前筛选条件的访客流水为安全 CSV（防公式注入） */
export async function export_visits_csv_async(query = {}) {
	const { whereSql, binds } = build_visit_filters(query)
	const limit = clamp_int(query.limit ?? MAX_EXPORT_ROWS, 1, MAX_EXPORT_ROWS, MAX_EXPORT_ROWS)
	const { rows } = await db.query(
		`SELECT created_at, domain, sub_app, path, query,
			COALESCE(extra_json->>'_title', '') AS title,
			uid, username_snapshot, vid, did, sid, ip, ip_region,
			device_type, browser, os, ref_domain,
			visible_ms, active_ms, scroll_pct, clicks, is_bot, risk_score,
			COALESCE(extra_json->>'_lastEvent', '') AS last_event
		 FROM ${T_VISIT} v
		 WHERE ${whereSql}
		 ORDER BY v.created_at DESC
		 LIMIT $${binds.length + 1}`,
		[...binds, limit],
	)

	const escape_csv = val => {
		let s = val == null ? '' : String(val)
		if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
		if (/[",\r\n]/.test(s)) s = `"${s.replaceAll('"', '""')}"`
		return s
	}

	const headers = [
		'时间',
		'域名',
		'子应用',
		'路径',
		'查询参数',
		'页面标题',
		'账号ID',
		'用户名',
		'访客ID',
		'设备ID',
		'会话ID',
		'IP',
		'归属地',
		'设备类型',
		'浏览器',
		'操作系统',
		'来源域名',
		'停留(ms)',
		'活跃(ms)',
		'滚动(%)',
		'点击数',
		'是否爬虫',
		'风险分',
		'最近事件',
	]

	const lines = [headers.join(',')]
	for (const r of rows || []) {
		lines.push(
			[
				format_shanghai_time(r.created_at),
				r.domain,
				r.sub_app,
				r.path,
				r.query,
				r.title,
				r.uid || '',
				r.username_snapshot || '',
				r.vid,
				r.did,
				r.sid,
				r.ip,
				r.ip_region,
				r.device_type,
				r.browser,
				r.os,
				r.ref_domain || '直接访问',
				r.visible_ms,
				r.active_ms,
				r.scroll_pct,
				r.clicks,
				r.is_bot ? '是' : '否',
				r.risk_score,
				r.last_event,
			]
				.map(escape_csv)
				.join(','),
		)
	}

	const filename = `pulse-visits-${dayjs().tz('Asia/Shanghai').format('YYYYMMDD-HHmmss')}.csv`
	return {
		filename,
		count: rows.length,
		truncated: rows.length >= limit,
		csv: `\uFEFF${lines.join('\r\n')}`,
	}
}

/** 筛选即出图 + 自由组合对比分析（控制 DB 并发 <= 2，返回汇总 KPI + 归一化地域 + 业务事件） */
export async function analyze_visits_async(body = {}) {
	const { whereSql, binds } = build_visit_filters(body)
	const [summaryRow, chartRow, compareSeries] = await run_limited(
		[
			async () => {
				const { rows } = await db.query(
					`SELECT
						COUNT(*)::int AS pv,
						COUNT(DISTINCT v.vid)::int AS uv_vid,
						COUNT(DISTINCT NULLIF(v.ip, ''))::int AS uv_ip,
						COUNT(DISTINCT v.uid)::int AS uv_uid,
						COUNT(DISTINCT COALESCE(NULLIF(v.sid, ''), v.vid))::int AS session_count,
						COALESCE(AVG(v.visible_ms) FILTER (WHERE v.visible_ms > 0), 0)::int AS avg_visible_ms,
						COALESCE(SUM(v.active_ms), 0)::bigint AS total_active_ms
					 FROM ${T_VISIT} v WHERE ${whereSql}`,
					binds,
				)
				return rows?.[0] || {}
			},
			async () => {
				const { rows } = await db.query(
					`WITH base AS (
						SELECT v.created_at, v.sub_app, v.domain, v.browser, v.os, v.ip_region, v.visible_ms, v.extra_json,
							COALESCE(NULLIF(v.ref_domain, ''), '直接访问') AS ref_domain
						FROM ${T_VISIT} v WHERE ${whereSql}
					),
					ev_items AS (
						SELECT COALESCE(e->>'name', '') AS event_name
						FROM base,
						LATERAL jsonb_array_elements(
							CASE WHEN jsonb_typeof(extra_json->'_events') = 'array' THEN extra_json->'_events' ELSE '[]'::jsonb END
						) e
						UNION ALL
						SELECT extra_json->>'_lastEvent' AS event_name
						FROM base
						WHERE (extra_json ? '_lastEvent') AND jsonb_typeof(extra_json->'_events') <> 'array'
					)
					SELECT
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT TO_CHAR((created_at AT TIME ZONE 'Asia/Shanghai')::date, 'YYYY-MM-DD') AS name, COUNT(*)::int AS value
							FROM base GROUP BY 1 ORDER BY 1 ASC
						) t) AS trend,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT sub_app AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 12) t) AS sub_apps,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT domain AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 12) t) AS domains,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT browser AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 10) t) AS browsers,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT os AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 10) t) AS os,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ip_region AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 60) t) AS regions,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ref_domain AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 12) t) AS referrers,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT
								CASE
									WHEN visible_ms < 5000 THEN '0-5s'
									WHEN visible_ms < 30000 THEN '5-30s'
									WHEN visible_ms < 120000 THEN '30s-2m'
									ELSE '2m+'
								END AS name,
								COUNT(*)::int AS value
							FROM base GROUP BY 1
						) t) AS active_dist,
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (
							SELECT event_name AS name, COUNT(*)::int AS value FROM ev_items WHERE event_name <> '' GROUP BY 1 ORDER BY 2 DESC LIMIT 12
						) t) AS top_events`,
					binds,
				)
				return rows?.[0] || {}
			},
			async () => {
				const compareType = sanitize_text(body.compareType || '', 16)
				const compareTargets = split_multi_values(body.compareTargets || [], 10)
				if (!['ip', 'vid', 'did'].includes(compareType) || compareTargets.length === 0) return []
				const { rows } = await db.query(
					`SELECT v.${compareType} AS target,
						TO_CHAR((v.created_at AT TIME ZONE 'Asia/Shanghai')::date, 'YYYY-MM-DD') AS day,
						COUNT(*)::int AS pv
					 FROM ${T_VISIT} v
					 WHERE ${whereSql} AND v.${compareType} = ANY($${binds.length + 1})
					 GROUP BY 1, 2 ORDER BY 2 ASC`,
					[...binds, compareTargets],
				)
				return rows || []
			},
		],
		2,
	)

	return {
		kpi: summaryRow,
		trend: chartRow.trend || [],
		subApps: chartRow.sub_apps || [],
		domains: chartRow.domains || [],
		browsers: chartRow.browsers || [],
		os: chartRow.os || [],
		regions: merge_normalized_regions(chartRow.regions || [], 12),
		referrers: chartRow.referrers || [],
		activeDist: chartRow.active_dist || [],
		topEvents: chartRow.top_events || [],
		compareSeries,
	}
}

/** 全局调查搜索（串行分步 + 前缀索引友好 + 超时保护 + 参数绑定） */
export async function search_entities_async(rawKeyword = '') {
	const keyword = sanitize_text(rawKeyword, 128)
	if (!keyword) throw new PulsePayloadError('请输入搜索关键词')
	const prefixVal = `${keyword}%`
	const likeVal = `%${keyword}%`

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		await client.query(`SET LOCAL statement_timeout = '5000'`)

		const ips = await client.query(`SELECT DISTINCT ip AS value, ip_region AS extra FROM ${T_VISIT} WHERE ip LIKE $1 LIMIT 10`, [prefixVal])
		const visitors = await client.query(`SELECT vid AS value, last_region AS extra FROM ${T_VISITOR} WHERE vid LIKE $1 LIMIT 10`, [prefixVal])
		const devices = await client.query(
			`SELECT did AS value, CONCAT(browser, ' / ', os) AS extra FROM ${T_DEVICE} WHERE did LIKE $1 OR fp LIKE $1 LIMIT 10`,
			[prefixVal],
		)
		const accounts = await client.query(
			`SELECT id::varchar AS value, username AS extra FROM base_user WHERE username ILIKE $1 OR id::varchar LIKE $2 LIMIT 10`,
			[likeVal, prefixVal],
		)
		const domains = await client.query(`SELECT domain AS value, alias_name AS extra FROM ${T_SITE} WHERE domain ILIKE $1 OR alias_name ILIKE $1 LIMIT 10`, [
			likeVal,
		])
		const tags = await client.query(`SELECT target_type, target_value AS value, tag_name AS extra FROM ${T_TAG} WHERE tag_name ILIKE $1 LIMIT 10`, [
			likeVal,
		])
		const notes = await client.query(
			`SELECT target_type, target_value AS value, LEFT(content, 40) AS extra FROM ${T_NOTE} WHERE content ILIKE $1 LIMIT 10`,
			[likeVal],
		)

		await client.query('COMMIT')
		return {
			ip: ips.rows.map(r => ({ type: 'ip', ...r })),
			visitor: visitors.rows.map(r => ({ type: 'vid', ...r })),
			device: devices.rows.map(r => ({ type: 'did', ...r })),
			account: accounts.rows.map(r => ({ type: 'uid', ...r })),
			domain: domains.rows.map(r => ({ type: 'domain', ...r })),
			tag: tags.rows.map(r => ({ type: r.target_type, value: r.value, extra: r.extra })),
			note: notes.rows.map(r => ({ type: r.target_type, value: r.value, extra: r.extra })),
		}
	} finally {
		client.release()
	}
}

/** 360° 实体调查详情（支持时间窗口切换、完整事件与标题） */
export async function get_entity_profile_async(targetType, targetValue, query = {}) {
	const type = sanitize_text(targetType, 24)
	const value = sanitize_text(targetValue, 255)
	if (!type || !value) throw new PulsePayloadError('缺少调查对象参数')

	const colMap = {
		ip: 'ip',
		ip_prefix: 'ip_prefix',
		vid: 'vid',
		did: 'did',
		fp: 'fp',
		uid: 'uid',
		domain: 'domain',
	}
	const col = colMap[type]
	if (!col) throw new PulsePayloadError(`不支持的调查对象类型: ${type}`)

	const rangePreset = sanitize_text(query.range || '30d', 16)
	const isAllRange = rangePreset === 'all'
	const daysMap = { '7d': 6, '30d': 29, '90d': 89 }
	const defaultSubDays = daysMap[rangePreset] ?? 29
	const { startAt, endAt } = sanitize_admin_range({
		startTime: query.startTime || dayjs().tz('Asia/Shanghai').subtract(defaultSubDays, 'day').startOf('day').toISOString(),
		endTime: query.endTime,
	})

	const timelineSql = isAllRange
		? `SELECT id, domain, sub_app, path, query, ref_domain, ip, ip_region, browser, os, device_type,
				sid, did, uid, username_snapshot, visible_ms, active_ms, duration_ms, scroll_pct, clicks,
				page_status, extra_json, geo_lat, geo_lng, geo_source, created_at
			 FROM ${T_VISIT}
			 WHERE ${col} = $1
			 ORDER BY created_at DESC LIMIT 150`
		: `SELECT id, domain, sub_app, path, query, ref_domain, ip, ip_region, browser, os, device_type,
				sid, did, uid, username_snapshot, visible_ms, active_ms, duration_ms, scroll_pct, clicks,
				page_status, extra_json, geo_lat, geo_lng, geo_source, created_at
			 FROM ${T_VISIT}
			 WHERE ${col} = $1 AND created_at >= $2 AND created_at <= $3
			 ORDER BY created_at DESC LIMIT 150`
	const timelineParams = isAllRange ? [value] : [value, startAt.toISOString(), endAt.toISOString()]

	const [summaryRes, timelineRes, tagsRes, notesRes, relations] = await run_limited(
		[
			() =>
				db.query(
					`SELECT
						COUNT(*)::int AS total_visits,
						COUNT(DISTINCT domain)::int AS site_count,
						COUNT(DISTINCT COALESCE(NULLIF(sid, ''), id))::int AS session_count,
						COALESCE(AVG(visible_ms) FILTER (WHERE visible_ms > 0), 0)::int AS avg_visible_ms,
						MIN(created_at) AS first_seen,
						MAX(created_at) AS last_seen,
						MODE() WITHIN GROUP (ORDER BY sub_app) AS top_sub_app,
						MODE() WITHIN GROUP (ORDER BY browser) AS top_browser,
						MODE() WITHIN GROUP (ORDER BY os) AS top_os,
						MODE() WITHIN GROUP (ORDER BY ip_region) AS top_region
					 FROM ${T_VISIT}
					 WHERE ${col} = $1`,
					[value],
				),
			() => db.query(timelineSql, timelineParams),
			() => db.query(`SELECT * FROM ${T_TAG} WHERE target_type = $1 AND target_value = $2 ORDER BY created_at DESC`, [type, value]),
			() => db.query(`SELECT * FROM ${T_NOTE} WHERE target_type = $1 AND target_value = $2 ORDER BY created_at DESC`, [type, value]),
			() => compute_entity_relations_async(type, value),
		],
		2,
	)

	const summary = summaryRes.rows[0] || {}
	return {
		target_type: type,
		target_value: value,
		range: rangePreset,
		summary: {
			...summary,
			top_region: normalize_region_bucket(summary.top_region || ''),
			first_seen: format_shanghai_time(summary.first_seen),
			last_seen: format_shanghai_time(summary.last_seen),
		},
		timeline: (timelineRes.rows || []).map(r => ({
			...r,
			created_at: format_shanghai_time(r.created_at),
		})),
		tags: (tagsRes.rows || []).map(r => ({
			...r,
			last_hit_at: format_shanghai_time(r.last_hit_at),
			created_at: format_shanghai_time(r.created_at),
		})),
		notes: (notesRes.rows || []).map(r => ({ ...r, created_at: format_shanghai_time(r.created_at) })),
		relations,
	}
}

const ROLLUP_LOCK_KEY = 'zengjin.work:pulse_rollup'

async function save_rollup_audit_async(summary, client = db) {
	await client
		.query(
			`INSERT INTO ${T_SETTING} (key, value, updated_at)
			 VALUES ('last_rollup_result', $1::jsonb, NOW())
			 ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
			[JSON.stringify(summary)],
		)
		.catch(() => {})
}

/** 每日汇总 + 过期会话关闭 + 分批清理 + 自动标签（含防并发咨询锁、全维度 JSON 汇总与完整执行审计） */
export async function run_daily_rollup_async({ statDate = '', runCleanup = true, runAutoTags = true, trigger = 'cron' } = {}) {
	const startedMs = Date.now()
	const startedAt = format_shanghai_time(new Date(startedMs))
	const platform = detect_runtime_platform()
	const targetDate = statDate || dayjs().tz('Asia/Shanghai').subtract(1, 'day').format('YYYY-MM-DD')
	const todayDate = dayjs().tz('Asia/Shanghai').format('YYYY-MM-DD')
	const range = [...new Set([targetDate, todayDate])]

	let lockClient = null
	let locked = false
	try {
		lockClient = await db.connect()
		const lockRes = await lockClient.query(`SELECT pg_try_advisory_lock(hashtext($1)) AS locked`, [ROLLUP_LOCK_KEY])
		locked = lockRes?.rows?.[0]?.locked === true
		if (!locked) {
			return {
				statDate: targetDate,
				range,
				platform,
				trigger,
				startedAt,
				finishedAt: format_shanghai_time(new Date()),
				durationMs: Date.now() - startedMs,
				status: 'skipped_locked',
			}
		}

		for (const dayStr of range) {
			await lockClient.query(
				`WITH day_visits AS (
					SELECT v.*,
						COALESCE(NULLIF(v.ref_domain, ''), '直接访问') AS ref_bucket,
						EXTRACT(HOUR FROM (v.created_at AT TIME ZONE 'Asia/Shanghai'))::int AS hr,
						EXTRACT(DOW FROM (v.created_at AT TIME ZONE 'Asia/Shanghai'))::int AS dow
					FROM ${T_VISIT} v
					WHERE (v.created_at AT TIME ZONE 'Asia/Shanghai')::date = ($1::text)::date
				),
				agg AS (
					SELECT
						dv.domain,
						dv.sub_app,
						MAX(dv.site_id) AS site_id,
						COUNT(*)::int AS pv,
						COUNT(DISTINCT dv.vid)::int AS uv_vid,
						COUNT(DISTINCT NULLIF(dv.did, ''))::int AS uv_did,
						COUNT(DISTINCT NULLIF(dv.fp, ''))::int AS uv_fp,
						COUNT(DISTINCT NULLIF(dv.ip, ''))::int AS uv_ip,
						COUNT(DISTINCT dv.uid)::int AS uv_uid,
						COALESCE(AVG(dv.active_ms) FILTER (WHERE dv.active_ms > 0), 0)::int AS avg_active_ms,
						COALESCE(SUM(dv.active_ms), 0)::bigint AS total_active_ms,
						COUNT(*) FILTER (WHERE dv.is_bot = true)::int AS bot_pv,
						COUNT(DISTINCT dv.vid) FILTER (WHERE (pvr.first_seen AT TIME ZONE 'Asia/Shanghai')::date = ($1::text)::date)::int AS new_visitors,
						COUNT(DISTINCT dv.vid) FILTER (WHERE (pvr.first_seen AT TIME ZONE 'Asia/Shanghai')::date < ($1::text)::date)::int AS returning_visitors
					FROM day_visits dv
					LEFT JOIN ${T_VISITOR} pvr ON pvr.vid = dv.vid
					GROUP BY dv.domain, dv.sub_app
				),
				src_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, ref_bucket AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				reg_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, COALESCE(NULLIF(ip_region, ''), '未知') AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				hr_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k::text, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, hr AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				br_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, COALESCE(NULLIF(browser, ''), 'unknown') AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				os_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, COALESCE(NULLIF(os, ''), 'unknown') AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				dev_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, COALESCE(NULLIF(device_type, ''), 'desktop') AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				),
				dh_agg AS (
					SELECT domain, sub_app, COALESCE(jsonb_object_agg(k, cnt), '{}'::jsonb) AS j
					FROM (SELECT domain, sub_app, (dow::text || ':' || hr::text) AS k, COUNT(*)::int AS cnt FROM day_visits GROUP BY 1, 2, 3) t
					GROUP BY 1, 2
				)
				INSERT INTO ${T_DAILY_STAT} (
					id, stat_date, domain, site_id, sub_app,
					pv, uv_vid, uv_did, uv_fp, uv_ip, uv_uid,
					avg_active_ms, total_active_ms, bot_pv,
					new_visitors, returning_visitors,
					source_json, region_json, hourly_json,
					browser_json, os_json, device_json, dow_hourly_json,
					updated_at
				)
				SELECT
					'pds_' || md5($1::text || ':' || a.domain || ':' || a.sub_app)::varchar(24),
					($1::text)::date,
					a.domain,
					a.site_id,
					a.sub_app,
					a.pv, a.uv_vid, a.uv_did, a.uv_fp, a.uv_ip, a.uv_uid,
					a.avg_active_ms, a.total_active_ms, a.bot_pv,
					a.new_visitors, a.returning_visitors,
					COALESCE(s.j, '{}'::jsonb),
					COALESCE(r.j, '{}'::jsonb),
					COALESCE(h.j, '{}'::jsonb),
					COALESCE(b.j, '{}'::jsonb),
					COALESCE(o.j, '{}'::jsonb),
					COALESCE(d.j, '{}'::jsonb),
					COALESCE(dh.j, '{}'::jsonb),
					NOW()
				FROM agg a
				LEFT JOIN src_agg s ON s.domain = a.domain AND s.sub_app = a.sub_app
				LEFT JOIN reg_agg r ON r.domain = a.domain AND r.sub_app = a.sub_app
				LEFT JOIN hr_agg h ON h.domain = a.domain AND h.sub_app = a.sub_app
				LEFT JOIN br_agg b ON b.domain = a.domain AND b.sub_app = a.sub_app
				LEFT JOIN os_agg o ON o.domain = a.domain AND o.sub_app = a.sub_app
				LEFT JOIN dev_agg d ON d.domain = a.domain AND d.sub_app = a.sub_app
				LEFT JOIN dh_agg dh ON dh.domain = a.domain AND dh.sub_app = a.sub_app
				ON CONFLICT (stat_date, domain, sub_app) DO UPDATE SET
					pv = EXCLUDED.pv,
					uv_vid = EXCLUDED.uv_vid,
					uv_did = EXCLUDED.uv_did,
					uv_fp = EXCLUDED.uv_fp,
					uv_ip = EXCLUDED.uv_ip,
					uv_uid = EXCLUDED.uv_uid,
					avg_active_ms = EXCLUDED.avg_active_ms,
					total_active_ms = EXCLUDED.total_active_ms,
					bot_pv = EXCLUDED.bot_pv,
					new_visitors = EXCLUDED.new_visitors,
					returning_visitors = EXCLUDED.returning_visitors,
					source_json = EXCLUDED.source_json,
					region_json = EXCLUDED.region_json,
					hourly_json = EXCLUDED.hourly_json,
					browser_json = EXCLUDED.browser_json,
					os_json = EXCLUDED.os_json,
					device_json = EXCLUDED.device_json,
					dow_hourly_json = EXCLUDED.dow_hourly_json,
					updated_at = NOW()`,
				[dayStr],
			)
		}

		// 关闭超过 30 分钟无活动的会话
		const closedRes = await lockClient.query(
			`UPDATE ${T_SESSION}
		 SET ended_at = last_seen_at, updated_at = NOW()
		 WHERE ended_at IS NULL AND last_seen_at < NOW() - INTERVAL '30 minutes'`,
		)

		// 分批清理过期访问流水与已结束的过期会话（保留 pulse_visitor 档案）
		let deletedVisits = 0
		let deletedSessions = 0
		if (runCleanup) {
			const { rows: settingRows } = await lockClient.query(`SELECT value FROM ${T_SETTING} WHERE key = 'visit_retention_days' LIMIT 1`)
			const retentionDays = Math.max(7, Number(settingRows?.[0]?.value ?? DEFAULT_RETENTION_DAYS) || DEFAULT_RETENTION_DAYS)
			for (let i = 0; i < CLEANUP_MAX_BATCHES; i++) {
				const delRes = await lockClient.query(
					`DELETE FROM ${T_VISIT}
				 WHERE id IN (
					SELECT id FROM ${T_VISIT}
					WHERE created_at < NOW() - MAKE_INTERVAL(days => $1::int)
					LIMIT $2
				 )`,
					[retentionDays, CLEANUP_BATCH_SIZE],
				)
				const cnt = Number(delRes.rowCount) || 0
				deletedVisits += cnt
				if (cnt < CLEANUP_BATCH_SIZE) break
			}
			const delSessRes = await lockClient.query(
				`DELETE FROM ${T_SESSION}
			 WHERE id IN (
				SELECT id FROM ${T_SESSION}
				WHERE ended_at IS NOT NULL AND last_seen_at < NOW() - MAKE_INTERVAL(days => $1::int)
				LIMIT $2
			 )`,
				[retentionDays, CLEANUP_BATCH_SIZE],
			)
			deletedSessions = Number(delSessRes.rowCount) || 0
		}

		let autoTagResult = { applied: 0 }
		if (runAutoTags) {
			autoTagResult = await run_auto_tags_async(lockClient)
		}

		const summary = {
			statDate: targetDate,
			range,
			platform,
			trigger,
			startedAt,
			finishedAt: format_shanghai_time(new Date()),
			durationMs: Date.now() - startedMs,
			closedSessions: Number(closedRes.rowCount) || 0,
			deletedVisits,
			deletedSessions,
			autoTagsApplied: autoTagResult.applied,
			executedAt: format_shanghai_time(new Date()),
			status: 'ok',
		}

		await save_rollup_audit_async(summary, lockClient)
		return summary
	} catch (error) {
		const failed = {
			statDate: targetDate,
			range,
			platform,
			trigger,
			startedAt,
			finishedAt: format_shanghai_time(new Date()),
			durationMs: Date.now() - startedMs,
			status: 'failed',
			error: String(error?.message || '汇总异常').slice(0, 300),
		}
		await save_rollup_audit_async(failed, lockClient || db)
		throw error
	} finally {
		if (lockClient) {
			try {
				if (locked) {
					await lockClient.query(`SELECT pg_advisory_unlock(hashtext($1))`, [ROLLUP_LOCK_KEY]).catch(() => {})
				}
			} finally {
				lockClient.release()
			}
		}
	}
}

/** 管理员批量删除访客流水（事务内同步扣减站点/访客/会话计数并清理空壳会话） */
export async function delete_visits_admin_async(rawIds = []) {
	const ids = [...new Set((Array.isArray(rawIds) ? rawIds : []).map(id => sanitize_text(id, 32)).filter(Boolean))].slice(0, 200)
	if (!ids.length) {
		throw new PulsePayloadError('请选择要删除的访问记录')
	}

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const { rows } = await client.query(
			`DELETE FROM ${T_VISIT} WHERE id = ANY($1::varchar[]) RETURNING id, site_id, vid, sid`,
			[ids],
		)
		if (rows.length > 0) {
			const siteCounts = new Map()
			const vidCounts = new Map()
			const sidCounts = new Map()
			for (const r of rows) {
				if (r.site_id) siteCounts.set(r.site_id, (siteCounts.get(r.site_id) || 0) + 1)
				if (r.vid) vidCounts.set(r.vid, (vidCounts.get(r.vid) || 0) + 1)
				if (r.sid) sidCounts.set(r.sid, (sidCounts.get(r.sid) || 0) + 1)
			}
			for (const [siteId, cnt] of siteCounts) {
				await client.query(`UPDATE ${T_SITE} SET total_visits = GREATEST(0, total_visits - $2), updated_at = NOW() WHERE id = $1`, [siteId, cnt])
			}
			for (const [vid, cnt] of vidCounts) {
				await client.query(`UPDATE ${T_VISITOR} SET visit_count = GREATEST(0, visit_count - $2), updated_at = NOW() WHERE vid = $1`, [vid, cnt])
			}
			for (const [sid, cnt] of sidCounts) {
				await client.query(`UPDATE ${T_SESSION} SET visit_count = GREATEST(0, visit_count - $2), updated_at = NOW() WHERE sid = $1`, [sid, cnt])
			}
			const affectedSids = [...sidCounts.keys()]
			if (affectedSids.length) {
				await client.query(`DELETE FROM ${T_SESSION} WHERE sid = ANY($1::varchar[]) AND visit_count <= 0`, [affectedSids])
			}
		}
		await client.query('COMMIT')
		return { deleted: rows.length }
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}
