import db from '#api_util/db.js'
import { upsert_notification_async } from '#api_util/notification_store.js'

import { DEFAULT_MAX_UNCLAIMED_SITES, MAIN_SITE_ALIAS_DOMAINS, MAIN_SITE_KEY, SITE_STATUSES, T_SETTING, T_SITE, T_VISIT } from './constants.js'
import { PulsePayloadError, format_shanghai_time, new_pulse_id, normalize_domain, sanitize_text } from './validation.js'

function parse_origin_host(rawOrigin = '') {
	if (!rawOrigin) return ''
	try {
		return normalize_domain(new URL(rawOrigin).hostname)
	} catch {
		return normalize_domain(rawOrigin)
	}
}

export function is_local_or_internal_domain(domain = '') {
	const d = normalize_domain(domain)
	if (!d) return true
	return (
		d === 'localhost' ||
		d === '127.0.0.1' ||
		d === '::1' ||
		d.endsWith('.local') ||
		d === 'tauri.localhost' ||
		d.endsWith('.tauri.localhost') ||
		/^10\./.test(d) ||
		/^192\.168\./.test(d) ||
		/^172\.(1[6-9]|2\d|3[01])\./.test(d)
	)
}

export function is_preview_or_ephemeral_domain(domain = '') {
	const d = normalize_domain(domain)
	if (!d) return false
	if (d.endsWith('.screenshot.edgeone.site')) return true
	if (/^zengjin(?:work)?-[a-z0-9-]+-zengjin\.vercel\.app$/i.test(d)) return true
	const extraSuffixes = String(process.env.PULSE_IGNORED_DOMAIN_SUFFIXES || '')
		.split(',')
		.map(s => s.trim().toLowerCase())
		.filter(Boolean)
	return extraSuffixes.some(suffix => d.endsWith(suffix))
}

/**
 * 校验站点与来源白名单：
 * - 已拉黑/停用站点（blocked/disabled）直接静默忽略（返回 null）
 * - 已认领/待认领站点正常采集（claimed 站点若配置了 allowed_origins 则校验白名单）
 * - 未知新域名自动发现为 unclaimed 并立即入库；若携带已被占用或主站 site_key，标记疑似镜像并推送 Admin 铃铛告警
 */
export async function resolve_or_discover_site_async({ siteKey, domain, origin, referer, sdkVersion, subApp = '', path = '' }) {
	const cleanDomain = normalize_domain(domain)
	if (!cleanDomain) {
		throw new PulsePayloadError('无效站点域名', 400)
	}
	if (is_local_or_internal_domain(cleanDomain) && process.env.PULSE_ALLOW_LOCAL_DOMAIN !== '1') {
		throw new PulsePayloadError('本地或桌面内部域名禁止写入生产采集', 403)
	}
	if (is_preview_or_ephemeral_domain(cleanDomain)) {
		return null
	}

	const { rows: byDomain } = await db.query(
		`SELECT * FROM ${T_SITE} WHERE domain = $1 OR COALESCE(collect_config->'alias_domains', '[]'::jsonb) ? $1 LIMIT 1`,
		[cleanDomain],
	)
	let site = byDomain?.[0] || null

	// 自有副域名（www.zengjin.work / 567080.xyz 等）默认归属主站，避免触发疑似镜像误报
	if (!site && MAIN_SITE_ALIAS_DOMAINS.includes(cleanDomain)) {
		const { rows: mainRows } = await db.query(`SELECT * FROM ${T_SITE} WHERE id = 'pulse_site_main' LIMIT 1`)
		site = mainRows?.[0] || null
	}

	if (!site) {
		const { rows: settingRows } = await db.query(`SELECT value FROM ${T_SETTING} WHERE key = 'max_unclaimed_sites' LIMIT 1`)
		const maxUnclaimed = Number(settingRows?.[0]?.value ?? DEFAULT_MAX_UNCLAIMED_SITES) || DEFAULT_MAX_UNCLAIMED_SITES
		const { rows: countRows } = await db.query(`SELECT COUNT(*)::int AS cnt FROM ${T_SITE} WHERE status = 'unclaimed'`)
		if ((countRows?.[0]?.cnt || 0) >= maxUnclaimed) {
			return null
		}

		const reportedKey = sanitize_text(siteKey || '', 64)
		let keyOccupied = false
		if (reportedKey && reportedKey !== 'auto') {
			const { rows: keyRows } = await db.query(`SELECT id FROM ${T_SITE} WHERE site_key = $1 LIMIT 1`, [reportedKey])
			keyOccupied = Boolean(keyRows?.length)
		}

		const useReportedKey = Boolean(reportedKey && reportedKey !== 'auto' && !keyOccupied)
		const finalKey = useReportedKey ? reportedKey : `site_${new_pulse_id().slice(0, 12)}`
		const suspectedClone = Boolean(reportedKey === MAIN_SITE_KEY || (keyOccupied && reportedKey))
		const aliasName = suspectedClone ? `${cleanDomain}（疑似镜像）` : cleanDomain
		const collectConfig = {
			reported_site_key: reportedKey || 'auto',
			suspected_clone: suspectedClone,
			first_sub_app: sanitize_text(subApp, 64),
			first_path: sanitize_text(path, 256),
		}

		const { rows: inserted } = await db.query(
			`INSERT INTO ${T_SITE} (id, domain, alias_name, site_key, status, allowed_origins, collect_config, last_active_at, last_sdk_version)
			 VALUES ($1, $2, $3, $4, 'unclaimed', '[]'::jsonb, $5::jsonb, NOW(), $6)
			 ON CONFLICT (domain) DO UPDATE SET last_sdk_version = EXCLUDED.last_sdk_version
			 RETURNING *, (xmax = 0) AS is_new`,
			[new_pulse_id(), cleanDomain, aliasName, finalKey, JSON.stringify(collectConfig), sanitize_text(sdkVersion, 32)],
		)
		site = inserted?.[0] || null
		if (!site) return null

		if (site.is_new) {
			await upsert_notification_async({
				appCode: 'pulse',
				category: suspectedClone ? 'suspected_clone' : 'new_site',
				severity: suspectedClone ? 'warning' : 'info',
				title: suspectedClone ? `发现疑似镜像/盗用站点：${cleanDomain}` : `发现新未认领站点：${cleanDomain}`,
				content: suspectedClone
					? `域名 ${cleanDomain} 携带了已有站点标识（${reportedKey}）上报访问，路径：${collectConfig.first_path || '/'}，请在「站点治理」核查。`
					: `新域名 ${cleanDomain}（site_key=${finalKey}）已自动接入采集，请在「站点治理」确认认领或拉黑。`,
				dedupeKey: `pulse:new_site:${cleanDomain}`,
				metadata: { domain: cleanDomain, site_key: finalKey, ...collectConfig },
				push: false,
			}).catch(() => {})
		}
	}

	if (site.status === 'blocked' || site.status === 'disabled') {
		return null
	}

	// Origin 白名单校验（允许缺失 Origin 的 sendBeacon / Tauri 环境，但拦截明显不匹配的恶意 Origin）
	const allowed = Array.isArray(site.allowed_origins) ? site.allowed_origins : []
	if (allowed.length > 0 && origin) {
		const originHost = parse_origin_host(origin)
		const matched = allowed.some(item => normalize_domain(item) === originHost)
		if (!matched) {
			throw new PulsePayloadError('来源域名不在白名单中', 403)
		}
	} else if (allowed.length > 0 && !origin && referer) {
		const refHost = parse_origin_host(referer)
		if (refHost && !allowed.some(item => normalize_domain(item) === refHost) && refHost !== site.domain) {
			throw new PulsePayloadError('Referer 不在白名单中', 403)
		}
	}

	return site
}

/** 公开配置查询 */
export async function get_public_site_config_async(siteKey) {
	const cleanKey = sanitize_text(siteKey, 64)
	if (!cleanKey) throw new PulsePayloadError('缺少 site_key')
	const { rows } = await db.query(`SELECT domain, status, default_sub_app, collect_config FROM ${T_SITE} WHERE site_key = $1 LIMIT 1`, [cleanKey])
	const site = rows?.[0]
	if (!site) return { enabled: false }
	return {
		enabled: site.status !== 'blocked' && site.status !== 'disabled',
		domain: site.domain,
		default_sub_app: site.default_sub_app,
		collect_config: site.collect_config || {},
	}
}

/** 管理端：站点列表 */
export async function list_sites_admin_async(query = {}) {
	const keyword = sanitize_text(query.keyword || '', 100)
	const status = sanitize_text(query.status || '', 20)
	const wheres = []
	const binds = []
	if (keyword) {
		binds.push(`%${keyword}%`)
		wheres.push(`(s.domain ILIKE $${binds.length} OR s.alias_name ILIKE $${binds.length} OR s.site_key ILIKE $${binds.length})`)
	}
	if (status && SITE_STATUSES.includes(status)) {
		binds.push(status)
		wheres.push(`s.status = $${binds.length}`)
	}
	const whereSql = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''
	const { rows } = await db.query(
		`SELECT s.*,
			COALESCE((
				SELECT COUNT(*)::int FROM pulse_visit v
				WHERE v.site_id = s.id AND (v.created_at AT TIME ZONE 'Asia/Shanghai')::date = (NOW() AT TIME ZONE 'Asia/Shanghai')::date
			), 0) AS today_pv
		 FROM ${T_SITE} s
		 ${whereSql}
		 ORDER BY (s.status = 'unclaimed') DESC, s.last_active_at DESC NULLS LAST, s.created_at DESC`,
		binds,
	)
	return rows.map(r => ({
		...r,
		last_active_at: format_shanghai_time(r.last_active_at),
		created_at: format_shanghai_time(r.created_at),
		updated_at: format_shanghai_time(r.updated_at),
	}))
}

/** 管理端：新增或认领/更新站点 */
export async function save_site_admin_async(body = {}, isUpdate = false) {
	const id = sanitize_text(body.id || '', 32)
	const domain = normalize_domain(body.domain || '')
	const aliasName = sanitize_text(body.alias_name ?? body.aliasName ?? '', 100)
	const status = SITE_STATUSES.includes(body.status) ? body.status : 'claimed'
	const defaultSubApp = sanitize_text(body.default_sub_app ?? body.defaultSubApp ?? '__root__', 64) || '__root__'
	const allowedOrigins = Array.isArray(body.allowed_origins ?? body.allowedOrigins)
		? (body.allowed_origins ?? body.allowedOrigins).map(normalize_domain).filter(Boolean).slice(0, 50)
		: []
	const hasAliasInput = body.alias_domains !== undefined || body.aliasDomains !== undefined
	const aliasDomains = Array.isArray(body.alias_domains ?? body.aliasDomains)
		? [...new Set((body.alias_domains ?? body.aliasDomains).map(normalize_domain).filter(Boolean))].slice(0, 30)
		: []

	if (isUpdate) {
		if (!id) throw new PulsePayloadError('缺少站点 id')
		const rawKey = sanitize_text(body.site_key ?? body.siteKey ?? '', 64)
		const nextKey = id === 'pulse_site_main' || !rawKey ? '' : /^[a-zA-Z0-9_-]{2,64}$/.test(rawKey) ? rawKey : ''
		if (rawKey && id !== 'pulse_site_main' && !nextKey) {
			throw new PulsePayloadError('site_key 格式无效')
		}
		const { rows } = await db.query(
			`UPDATE ${T_SITE}
			 SET alias_name = COALESCE(NULLIF($2, ''), alias_name),
			     status = $3,
			     allowed_origins = $4::jsonb,
			     default_sub_app = $5,
			     site_key = COALESCE(NULLIF($6, ''), site_key),
			     collect_config = CASE
			     	WHEN $7::boolean THEN COALESCE(collect_config, '{}'::jsonb) || jsonb_build_object('alias_domains', $8::jsonb)
			     	ELSE collect_config
			     END,
			     updated_at = NOW()
			 WHERE id = $1
			 RETURNING *`,
			[id, aliasName, status, JSON.stringify(allowedOrigins), defaultSubApp, nextKey, hasAliasInput, JSON.stringify(aliasDomains)],
		)
		if (!rows?.length) throw new PulsePayloadError('站点不存在', 404)
		return rows[0]
	}

	if (!domain) throw new PulsePayloadError('域名格式无效')
	const siteKey = sanitize_text(body.site_key || body.siteKey || `site_${new_pulse_id().slice(0, 12)}`, 64)
	const collectConfig = aliasDomains.length ? { alias_domains: aliasDomains } : {}
	const { rows } = await db.query(
		`INSERT INTO ${T_SITE} (id, domain, alias_name, site_key, status, allowed_origins, default_sub_app, collect_config)
		 VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8::jsonb)
		 RETURNING *`,
		[new_pulse_id(), domain, aliasName || domain, siteKey, status, JSON.stringify(allowedOrigins), defaultSubApp, JSON.stringify(collectConfig)],
	)
	return rows[0]
}

export async function delete_site_admin_async(id, { purgeVisits = false } = {}) {
	const cleanId = sanitize_text(id, 32)
	if (!cleanId) throw new PulsePayloadError('缺少站点 id')
	if (cleanId === 'pulse_site_main') throw new PulsePayloadError('主站记录不允许删除')

	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const { rows: found } = await client.query(`SELECT id, domain FROM ${T_SITE} WHERE id = $1 LIMIT 1`, [cleanId])
		const domain = found?.[0]?.domain || ''
		let purgedVisits = 0

		if (purgeVisits && domain) {
			const delVisits = await client.query(`DELETE FROM ${T_VISIT} WHERE site_id = $1 OR domain = $2`, [cleanId, domain])
			purgedVisits = Number(delVisits.rowCount) || 0
			await client.query(`DELETE FROM pulse_session WHERE site_id = $1`, [cleanId])
			await client.query(`DELETE FROM pulse_daily_stat WHERE site_id = $1 OR domain = $2`, [cleanId, domain])
			await client.query(`DELETE FROM admin_notification WHERE app_code = 'pulse' AND dedupe_key = $1`, [`pulse:new_site:${domain}`]).catch(() => {})
		}

		await client.query(`DELETE FROM ${T_SITE} WHERE id = $1`, [cleanId])
		await client.query('COMMIT')
		return { deleted: true, purgedVisits }
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}
