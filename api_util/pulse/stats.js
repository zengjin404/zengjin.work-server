import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone.js'
import utc from 'dayjs/plugin/utc.js'

import db from '#api_util/db.js'

import {
	CLEANUP_BATCH_SIZE,
	CLEANUP_MAX_BATCHES,
	DEFAULT_RETENTION_DAYS,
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
} from './constants.js'
import { compute_entity_relations_async } from './identity.js'
import { detect_runtime_platform } from './parser.js'
import { run_auto_tags_async } from './risk.js'
import {
	PulsePayloadError,
	format_shanghai_time,
	new_pulse_id,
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

/** 构造统一访客流水 WHERE 条件（严格参数化） */
function build_visit_filters(filters = {}) {
	const { startAt, endAt } = sanitize_admin_range(filters)
	const wheres = [`v.created_at >= $1`, `v.created_at <= $2`]
	const binds = [startAt.toISOString(), endAt.toISOString()]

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
	addAny('v.fp', split_multi_values(filters.fps || filters.fp))
	addAny('v.uid', split_multi_values(filters.uids || filters.uid))
	addAny(
		'v.ref_domain',
		split_multi_values(filters.refDomains || filters.ref_domain)
			.map(normalize_domain)
			.filter(Boolean),
	)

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
			  AND (
				(t.target_type = 'vid' AND t.target_value = v.vid)
				OR (t.target_type = 'did' AND t.target_value = v.did)
				OR (t.target_type = 'fp' AND t.target_value = v.fp)
				OR (t.target_type = 'ip' AND t.target_value = v.ip)
				OR (t.target_type = 'ip_prefix' AND t.target_value = v.ip_prefix)
				OR (t.target_type = 'uid' AND t.target_value = v.uid)
				OR (t.target_type = 'domain' AND t.target_value = v.domain)
			  )
		)`)
	}

	if (filters.hideExcluded === true || filters.hideExcluded === 'true' || filters.hideExcluded === '1' || filters.hitExclude === '0') {
		wheres.push(`NOT EXISTS (
			SELECT 1 FROM ${T_TAG} t
			WHERE t.is_exclude = true
			  AND (
				(t.target_type = 'vid' AND t.target_value = v.vid)
				OR (t.target_type = 'ip' AND t.target_value = v.ip)
				OR (t.target_type = 'ip_prefix' AND t.target_value = v.ip_prefix)
				OR (t.target_type = 'uid' AND t.target_value = v.uid)
				OR (t.target_type = 'domain' AND t.target_value = v.domain)
			  )
		)`)
	} else if (filters.hitExclude === '1') {
		wheres.push(`EXISTS (
			SELECT 1 FROM ${T_TAG} t
			WHERE t.is_exclude = true
			  AND (
				(t.target_type = 'vid' AND t.target_value = v.vid)
				OR (t.target_type = 'ip' AND t.target_value = v.ip)
				OR (t.target_type = 'uid' AND t.target_value = v.uid)
			  )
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

	return { whereSql: wheres.join(' AND '), binds }
}

/** 数据总览（并发 DB 查询严格 <= 2；非细分过滤时历史天优先读 pulse_daily_stat） */
export async function get_overview_async(query = {}) {
	const { startAt, endAt } = sanitize_admin_range(query)
	const { whereSql, binds } = build_visit_filters(query)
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

	// 合并为 4 组查询，且通过 run_limited(..., 2) 严格控制并发 <= 2
	const [kpiRow, chartRow, healthRow, siteHealthRows] = await run_limited(
		[
			async () => {
				const [kpiRes, newReturnRes] = await Promise.all([
					db.query(
						`SELECT
							COUNT(*)::int AS pv,
							COUNT(DISTINCT v.vid)::int AS uv_vid,
							COUNT(DISTINCT NULLIF(v.did, ''))::int AS uv_did,
							COUNT(DISTINCT NULLIF(v.ip, ''))::int AS uv_ip,
							COUNT(DISTINCT NULLIF(v.fp, ''))::int AS uv_fp,
							COUNT(DISTINCT v.uid)::int AS uv_uid,
							COALESCE(AVG(v.visible_ms), 0)::int AS avg_visible_ms,
							COALESCE(SUM(v.active_ms), 0)::bigint AS total_active_ms,
							COUNT(*) FILTER (WHERE v.is_bot = true)::int AS bot_pv
						 FROM ${T_VISIT} v WHERE ${whereSql}`,
						binds,
					),
					db.query(
						`SELECT
							COUNT(*) FILTER (WHERE pvr.visit_count <= 1)::int AS new_visitors,
							COUNT(*) FILTER (WHERE pvr.visit_count > 1)::int AS returning_visitors
						 FROM (SELECT DISTINCT v.vid FROM ${T_VISIT} v WHERE ${whereSql}) d
						 JOIN ${T_VISITOR} pvr ON pvr.vid = d.vid`,
						binds,
					),
				])
				return { ...(kpiRes.rows[0] || {}), ...(newReturnRes.rows[0] || {}) }
			},
			async () => {
				const { rows } = await db.query(
					`WITH base AS (
						SELECT v.created_at, v.sub_app, v.domain, COALESCE(NULLIF(v.ref_domain, ''), '直接访问') AS ref_domain,
							v.browser, v.os, v.device_type, v.ip_region, v.vid, v.is_bot
						FROM ${T_VISIT} v WHERE ${whereSql}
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
						(SELECT COALESCE(json_agg(t), '[]'::json) FROM (SELECT ip_region AS name, COUNT(*)::int AS value FROM base GROUP BY 1 ORDER BY 2 DESC LIMIT 15) t) AS regions`,
					binds,
				)
				return rows[0] || {}
			},
			async () => {
				const { rows } = await db.query(
					`SELECT
						COUNT(*) FILTER (WHERE status = 'unclaimed')::int AS unclaimed_count,
						COUNT(*)::int AS total_sites,
						MAX(last_active_at) AS last_success_at,
						(SELECT value FROM ${T_SETTING} WHERE key = 'last_rollup_result' LIMIT 1) AS last_rollup
					 FROM ${T_SITE}`,
				)
				return rows[0] || {}
			},
			async () => {
				const { rows } = await db.query(
					`SELECT s.id, s.domain, s.alias_name, s.status, s.last_active_at, s.last_sdk_version,
						COALESCE((
							SELECT COUNT(*)::int FROM ${T_VISIT} v
							WHERE v.site_id = s.id AND (v.created_at AT TIME ZONE 'Asia/Shanghai')::date = (NOW() AT TIME ZONE 'Asia/Shanghai')::date
						), 0) AS today_pv
					 FROM ${T_SITE} s ORDER BY s.last_active_at DESC NULLS LAST LIMIT 20`,
				)
				return rows
			},
		],
		2,
	)

	return {
		kpi: kpiRow,
		missingRollupDays,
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
			regions: chartRow.regions || [],
		},
		health: {
			...healthRow,
			last_success_at: format_shanghai_time(healthRow.last_success_at),
			sites: (siteHealthRows || []).map(s => ({ ...s, last_active_at: format_shanghai_time(s.last_active_at) })),
		},
	}
}

/** 访客流水多维分页查询 */
export async function query_visits_async(query = {}) {
	const { page, size, offset } = sanitize_admin_range(query)
	const { whereSql, binds } = build_visit_filters(query)

	const [countRes, listRes] = await Promise.all([
		db.query(`SELECT COUNT(*)::int AS total FROM ${T_VISIT} v WHERE ${whereSql}`, binds),
		db.query(
			`SELECT v.*,
				COALESCE((
					SELECT json_agg(json_build_object('tag_name', t.tag_name, 'tag_color', t.tag_color, 'is_exclude', t.is_exclude))
					FROM ${T_TAG} t
					WHERE (t.target_type = 'vid' AND t.target_value = v.vid)
					   OR (t.target_type = 'did' AND t.target_value = v.did)
					   OR (t.target_type = 'fp' AND t.target_value = v.fp)
					   OR (t.target_type = 'ip' AND t.target_value = v.ip)
					   OR (t.target_type = 'ip_prefix' AND t.target_value = v.ip_prefix)
					   OR (t.target_type = 'uid' AND t.target_value = v.uid)
					   OR (t.target_type = 'domain' AND t.target_value = v.domain)
				), '[]'::json) AS tags
			 FROM ${T_VISIT} v
			 WHERE ${whereSql}
			 ORDER BY v.created_at DESC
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

/** 筛选即出图 + 自由组合对比分析 */
export async function analyze_visits_async(body = {}) {
	const { whereSql, binds } = build_visit_filters(body)
	const [trend, subApps, domains, browsers, os, regions, referrers, activeDist] = await Promise.all([
		db.query(
			`SELECT TO_CHAR((v.created_at AT TIME ZONE 'Asia/Shanghai')::date, 'YYYY-MM-DD') AS name, COUNT(*)::int AS value
			 FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 1 ASC`,
			binds,
		),
		db.query(`SELECT v.sub_app AS name, COUNT(*)::int AS value FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 12`, binds),
		db.query(`SELECT v.domain AS name, COUNT(*)::int AS value FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 12`, binds),
		db.query(`SELECT v.browser AS name, COUNT(*)::int AS value FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, binds),
		db.query(`SELECT v.os AS name, COUNT(*)::int AS value FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 10`, binds),
		db.query(`SELECT v.ip_region AS name, COUNT(*)::int AS value FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 12`, binds),
		db.query(
			`SELECT COALESCE(NULLIF(v.ref_domain, ''), '直接访问') AS name, COUNT(*)::int AS value
			 FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1 ORDER BY 2 DESC LIMIT 12`,
			binds,
		),
		db.query(
			`SELECT
				CASE
					WHEN v.visible_ms < 5000 THEN '0-5s'
					WHEN v.visible_ms < 30000 THEN '5-30s'
					WHEN v.visible_ms < 120000 THEN '30s-2m'
					ELSE '2m+'
				END AS name,
				COUNT(*)::int AS value
			 FROM ${T_VISIT} v WHERE ${whereSql} GROUP BY 1`,
			binds,
		),
	])

	let compareSeries = []
	const compareType = sanitize_text(body.compareType || '', 16)
	const compareTargets = split_multi_values(body.compareTargets || [], 10)
	if (['ip', 'vid', 'did'].includes(compareType) && compareTargets.length > 0) {
		const { rows } = await db.query(
			`SELECT v.${compareType} AS target,
				TO_CHAR((v.created_at AT TIME ZONE 'Asia/Shanghai')::date, 'YYYY-MM-DD') AS day,
				COUNT(*)::int AS pv
			 FROM ${T_VISIT} v
			 WHERE ${whereSql} AND v.${compareType} = ANY($${binds.length + 1})
			 GROUP BY 1, 2 ORDER BY 2 ASC`,
			[...binds, compareTargets],
		)
		compareSeries = rows
	}

	return {
		trend: trend.rows,
		subApps: subApps.rows,
		domains: domains.rows,
		browsers: browsers.rows,
		os: os.rows,
		regions: regions.rows,
		referrers: referrers.rows,
		activeDist: activeDist.rows,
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

/** 360° 实体调查详情 */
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

	const { startAt, endAt } = sanitize_admin_range({
		startTime: query.startTime || dayjs().subtract(29, 'day').startOf('day').toISOString(),
		endTime: query.endTime,
	})

	const [summaryRes, timelineRes, tagsRes, notesRes, relations] = await Promise.all([
		db.query(
			`SELECT
				COUNT(*)::int AS total_visits,
				COUNT(DISTINCT domain)::int AS site_count,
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
		db.query(
			`SELECT id, domain, sub_app, path, ref_domain, ip, ip_region, browser, os, device_type,
				visible_ms, active_ms, scroll_pct, geo_lat, geo_lng, geo_source, created_at
			 FROM ${T_VISIT}
			 WHERE ${col} = $1 AND created_at >= $2 AND created_at <= $3
			 ORDER BY created_at DESC LIMIT 100`,
			[value, startAt.toISOString(), endAt.toISOString()],
		),
		db.query(`SELECT * FROM ${T_TAG} WHERE target_type = $1 AND target_value = $2 ORDER BY created_at DESC`, [type, value]),
		db.query(`SELECT * FROM ${T_NOTE} WHERE target_type = $1 AND target_value = $2 ORDER BY created_at DESC`, [type, value]),
		compute_entity_relations_async(type, value),
	])

	const summary = summaryRes.rows[0] || {}
	return {
		target_type: type,
		target_value: value,
		summary: {
			...summary,
			first_seen: format_shanghai_time(summary.first_seen),
			last_seen: format_shanghai_time(summary.last_seen),
		},
		timeline: timelineRes.rows.map(r => ({ ...r, created_at: format_shanghai_time(r.created_at) })),
		tags: tagsRes.rows.map(r => ({ ...r, last_hit_at: format_shanghai_time(r.last_hit_at), created_at: format_shanghai_time(r.created_at) })),
		notes: notesRes.rows.map(r => ({ ...r, created_at: format_shanghai_time(r.created_at) })),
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

/** 每日汇总 + 过期会话关闭 + 分批清理 + 自动标签（含防并发咨询锁与完整执行审计） */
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
				`INSERT INTO ${T_DAILY_STAT} (
				id, stat_date, domain, site_id, sub_app,
				pv, uv_vid, uv_did, uv_fp, uv_ip, uv_uid,
				avg_active_ms, total_active_ms, bot_pv, updated_at
			)
			SELECT
				'pds_' || md5($1::text || ':' || domain || ':' || sub_app)::varchar(24),
				($1::text)::date,
				domain,
				MAX(site_id),
				sub_app,
				COUNT(*)::int,
				COUNT(DISTINCT vid)::int,
				COUNT(DISTINCT NULLIF(did, ''))::int,
				COUNT(DISTINCT NULLIF(fp, ''))::int,
				COUNT(DISTINCT NULLIF(ip, ''))::int,
				COUNT(DISTINCT uid)::int,
				COALESCE(AVG(active_ms), 0)::int,
				COALESCE(SUM(active_ms), 0)::bigint,
				COUNT(*) FILTER (WHERE is_bot = true)::int,
				NOW()
			FROM ${T_VISIT}
			WHERE (created_at AT TIME ZONE 'Asia/Shanghai')::date = ($1::text)::date
			GROUP BY domain, sub_app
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

/** 管理员批量删除访客流水（事务内同步扣减站点/访客/会话计数） */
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
