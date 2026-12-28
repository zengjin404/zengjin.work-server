import db from '#api_util/db.js'
import { hit_rate_limit_async, upsert_notification_async } from '#api_util/notification_store.js'

import {
	MAIN_SITE_ALIAS_DOMAINS,
	MAX_EVENTS_PER_VISIT,
	T_DEVICE,
	T_SESSION,
	T_SETTING,
	T_SITE,
	T_TAG,
	T_VISIT,
	T_VISITOR,
} from './constants.js'
import { upsert_authenticated_identities_async, verify_auth_user_async } from './identity.js'
import { extract_client_ip, parse_user_agent, resolve_ip_region_async } from './parser.js'
import { compute_risk_score } from './risk.js'
import { resolve_or_discover_site_async } from './site.js'
import { PulsePayloadError, new_pulse_id, parse_and_validate_collect_payload, validate_webhook_url } from './validation.js'

/**
 * 批量采集核心逻辑（Serverless 安全：全部关键持久化均 await 完成后再返回）
 */
export async function collect_events_async(req, rawBody) {
	const { ip, ipPrefix, ipSource } = extract_client_ip(req)
	const rateKey = `ip:${ip || 'unknown'}`
	const allowed = await hit_rate_limit_async('pulse-collect-min', rateKey, 180, 60000).catch(() => true)
	if (!allowed) {
		throw new PulsePayloadError('请求过于频繁', 429)
	}

	const { siteKey, sdkVersion, events } = parse_and_validate_collect_payload(rawBody)
	const primaryEvent = events[0]

	const site = await resolve_or_discover_site_async({
		siteKey,
		domain: primaryEvent.domain,
		origin: req?.headers?.origin || req?.headers?.Origin || '',
		referer: req?.headers?.referer || req?.headers?.Referer || primaryEvent.referrer,
		sdkVersion,
		subApp: primaryEvent.subApp,
		path: primaryEvent.path,
	})
	if (!site) {
		return {
			accepted: 0,
			inserted: 0,
			ignored: true,
			site_id: null,
		}
	}

	// 严格校验同批所有事件域名均与已校验站点（含别名域名）一致，防止第一条掩盖后续非法事件
	const validDomains = new Set([site.domain])
	const configuredAliases = Array.isArray(site.collect_config?.alias_domains) ? site.collect_config.alias_domains : []
	for (const d of configuredAliases) validDomains.add(String(d || '').toLowerCase())
	if (site.id === 'pulse_site_main') {
		for (const d of MAIN_SITE_ALIAS_DOMAINS) validDomains.add(d)
	}
	for (const ev of events) {
		if (!validDomains.has(ev.domain)) {
			throw new PulsePayloadError('同批事件域名与站点归属不一致', 403)
		}
	}

	const ua = String(req?.headers?.['user-agent'] || '').slice(0, 1024)
	const uaInfo = parse_user_agent(ua)
	const ipRegion = await resolve_ip_region_async(ip, req?.headers || {}, '', req?.eo?.geo)
	const riskScore = compute_risk_score({ ...uaInfo, ua, headers: req?.headers || {} })
	let authUser = await verify_auth_user_async(req, '', { allowRefreshFallback: false })

	// 1. 同批事件按 visit_id 合并，明确区分是否包含 enter，并保留完整 _events 序列与页面标题 _title
	const defaultSubApp = String(site.default_sub_app || '').trim() || '__root__'
	const visitMap = new Map()
	for (const ev of events) {
		const prev = visitMap.get(ev.id)
		const mergedExtra = prev ? { ...prev.extraJson, ...ev.extraJson } : { ...ev.extraJson }
		const prevEvents = Array.isArray(prev?.trackEvents) ? prev.trackEvents : []
		const nextEvents = [...prevEvents]
		if (ev.type === 'track' && ev.eventName) {
			mergedExtra._lastEvent = ev.eventName
			const props = { ...ev.extraJson }
			delete props._lastEvent
			delete props._events
			delete props._title
			nextEvents.push({
				name: ev.eventName,
				ts: ev.createdAt.toISOString(),
				...(Object.keys(props).length ? { props } : {}),
			})
		}
		if (nextEvents.length > 0) {
			mergedExtra._events = nextEvents.slice(-MAX_EVENTS_PER_VISIT)
		}
		const resolvedTitle = ev.title || prev?.title || ''
		if (resolvedTitle) {
			mergedExtra._title = resolvedTitle
		}
		const resolvedSubApp = ev.subApp === '__root__' && defaultSubApp !== '__root__' ? defaultSubApp : ev.subApp
		visitMap.set(ev.id, {
			...ev,
			subApp: resolvedSubApp,
			title: resolvedTitle,
			hasEnter: Boolean(prev?.hasEnter || ev.type === 'enter'),
			trackEvents: nextEvents,
			extraJson: mergedExtra,
			visibleMs: Math.max(prev?.visibleMs || 0, ev.visibleMs),
			activeMs: Math.max(prev?.activeMs || 0, ev.activeMs),
			durationMs: Math.max(prev?.durationMs || 0, ev.durationMs),
			scrollPct: Math.max(prev?.scrollPct || 0, ev.scrollPct),
			clicks: Math.max(prev?.clicks || 0, ev.clicks),
		})
	}
	const visits = [...visitMap.values()]
	const enterVisits = visits.filter(v => v.hasEnter)

	let newPvCount = 0
	const insertedIds = new Set()
	const client = await db.connect()
	try {
		await client.query('BEGIN')

		// 若请求未带 Token，但同会话已通过 identify 验证，则继承同 sid+vid 的已验证 uid
		if (!authUser && primaryEvent.sid) {
			const { rows: sessRows } = await client.query(
				`SELECT s.uid, u.username
				 FROM ${T_SESSION} s
				 JOIN base_user u ON u.id = s.uid
				 WHERE s.sid = $1 AND s.vid = $2 AND s.uid IS NOT NULL AND u.status = 1
				 LIMIT 1`,
				[primaryEvent.sid, primaryEvent.vid],
			)
			if (sessRows?.[0]?.uid) {
				authUser = { uid: String(sessRows[0].uid), username: String(sessRows[0].username || '') }
			}
		}

		// 2. 仅对 enter 事件执行 INSERT ... ON CONFLICT DO NOTHING RETURNING id，精确统计新增 PV
		if (enterVisits.length > 0) {
			const insertRes = await client.query(
				`INSERT INTO ${T_VISIT} (
					id, site_id, domain, protocol, sub_app, path, query, referrer, ref_domain,
					vid, did, sid, uid, username_snapshot, fp, hw_fp, fp_version,
					ip, ip_prefix, ip_source, ip_region, ua, browser, browser_version, os, os_version, device_type,
					screen, dpr, language, timezone, gpu_renderer, hardware_concurrency, device_memory, network_type,
					geo_lat, geo_lng, geo_accuracy, geo_source,
					created_at, visible_ms, active_ms, duration_ms, scroll_pct, clicks, page_status, is_bot, bot_type, risk_score, extra_json
				)
				SELECT * FROM UNNEST(
					$1::varchar[], $2::varchar[], $3::varchar[], $4::varchar[], $5::varchar[], $6::varchar[], $7::varchar[], $8::varchar[], $9::varchar[],
					$10::varchar[], $11::varchar[], $12::varchar[], $13::varchar[], $14::varchar[], $15::varchar[], $16::varchar[], $17::varchar[],
					$18::varchar[], $19::varchar[], $20::varchar[], $21::varchar[], $22::text[], $23::varchar[], $24::varchar[], $25::varchar[], $26::varchar[], $27::varchar[],
					$28::varchar[], $29::numeric[], $30::varchar[], $31::varchar[], $32::varchar[], $33::smallint[], $34::numeric[], $35::varchar[],
					$36::double precision[], $37::double precision[], $38::double precision[], $39::varchar[],
					$40::timestamptz[], $41::integer[], $42::integer[], $43::integer[], $44::smallint[], $45::integer[], $46::varchar[], $47::boolean[], $48::varchar[], $49::smallint[], $50::jsonb[]
				)
				ON CONFLICT (id) DO NOTHING
				RETURNING id`,
				[
					enterVisits.map(v => v.id),
					enterVisits.map(() => site.id),
					enterVisits.map(v => v.domain),
					enterVisits.map(v => v.protocol),
					enterVisits.map(v => v.subApp),
					enterVisits.map(v => v.path),
					enterVisits.map(v => v.query),
					enterVisits.map(v => v.referrer),
					enterVisits.map(v => v.refDomain),
					enterVisits.map(v => v.vid),
					enterVisits.map(v => v.did),
					enterVisits.map(v => v.sid),
					enterVisits.map(() => authUser?.uid || null),
					enterVisits.map(() => authUser?.username || ''),
					enterVisits.map(v => v.fp),
					enterVisits.map(v => v.hwFp),
					enterVisits.map(v => v.fpVersion),
					enterVisits.map(() => ip),
					enterVisits.map(() => ipPrefix),
					enterVisits.map(() => ipSource),
					enterVisits.map(() => ipRegion),
					enterVisits.map(() => ua),
					enterVisits.map(() => uaInfo.browser),
					enterVisits.map(() => uaInfo.browserVersion),
					enterVisits.map(() => uaInfo.os),
					enterVisits.map(() => uaInfo.osVersion),
					enterVisits.map(() => uaInfo.deviceType),
					enterVisits.map(v => v.screen),
					enterVisits.map(v => v.dpr),
					enterVisits.map(v => v.language),
					enterVisits.map(v => v.timezone),
					enterVisits.map(v => v.gpuRenderer),
					enterVisits.map(v => v.hardwareConcurrency),
					enterVisits.map(v => v.deviceMemory),
					enterVisits.map(v => v.networkType),
					enterVisits.map(v => v.geoLat),
					enterVisits.map(v => v.geoLng),
					enterVisits.map(v => v.geoAccuracy),
					enterVisits.map(v => v.geoSource),
					enterVisits.map(v => v.createdAt.toISOString()),
					enterVisits.map(v => v.visibleMs),
					enterVisits.map(v => v.activeMs),
					enterVisits.map(v => v.durationMs),
					enterVisits.map(v => v.scrollPct),
					enterVisits.map(v => v.clicks),
					enterVisits.map(v => v.pageStatus),
					enterVisits.map(() => uaInfo.isBot),
					enterVisits.map(() => uaInfo.botType),
					enterVisits.map(() => riskScore),
					enterVisits.map(v => JSON.stringify(v.extraJson)),
				],
			)
			newPvCount = insertRes.rows?.length || 0
			for (const r of insertRes.rows || []) {
				if (r?.id) insertedIds.add(r.id)
			}
		}

		// 3. 批量更新已存在 visit 的离页时长、滚动、点击与自定义事件序列（绝不新增 PV 计数，且避免重复追加刚插入的新记录）
		const updateVisits = visits.filter(v => !insertedIds.has(v.id))
		if (updateVisits.length > 0) {
			await client.query(
				`UPDATE ${T_VISIT} AS v
				 SET visible_ms = GREATEST(v.visible_ms, u.visible_ms),
				     active_ms = GREATEST(v.active_ms, u.active_ms),
				     duration_ms = GREATEST(v.duration_ms, u.duration_ms),
				     scroll_pct = GREATEST(v.scroll_pct, u.scroll_pct),
				     clicks = GREATEST(v.clicks, u.clicks),
				     page_status = u.page_status,
				     uid = COALESCE(v.uid, u.uid),
				     username_snapshot = CASE WHEN v.uid IS NULL AND u.uid IS NOT NULL THEN u.username_snapshot ELSE v.username_snapshot END,
				     extra_json = CASE
				     	WHEN jsonb_typeof(u.extra_json->'_events') = 'array' THEN
				     		(v.extra_json || u.extra_json) || jsonb_build_object(
				     			'_events',
				     			(
				     				SELECT COALESCE(jsonb_agg(elem ORDER BY ord), '[]'::jsonb)
				     				FROM (
				     					SELECT elem, ord
				     					FROM jsonb_array_elements(
				     						(CASE WHEN jsonb_typeof(v.extra_json->'_events') = 'array' THEN v.extra_json->'_events' ELSE '[]'::jsonb END)
				     						|| (u.extra_json->'_events')
				     					) WITH ORDINALITY AS t(elem, ord)
				     					ORDER BY ord DESC
				     					LIMIT ${MAX_EVENTS_PER_VISIT}
				     				) sub
				     			)
				     		)
				     	ELSE v.extra_json || u.extra_json
				     END,
				     updated_at = NOW()
				 FROM UNNEST(
					$1::varchar[], $2::integer[], $3::integer[], $4::integer[], $5::smallint[], $6::integer[],
					$7::varchar[], $8::varchar[], $9::varchar[], $10::jsonb[]
				 ) AS u(id, visible_ms, active_ms, duration_ms, scroll_pct, clicks, page_status, uid, username_snapshot, extra_json)
				 WHERE v.id = u.id`,
				[
					updateVisits.map(v => v.id),
					updateVisits.map(v => v.visibleMs),
					updateVisits.map(v => v.activeMs),
					updateVisits.map(v => v.durationMs),
					updateVisits.map(v => v.scrollPct),
					updateVisits.map(v => v.clicks),
					updateVisits.map(v => v.pageStatus),
					updateVisits.map(() => authUser?.uid || null),
					updateVisits.map(() => authUser?.username || ''),
					updateVisits.map(v => JSON.stringify(v.extraJson)),
				],
			)
		}

		// 4. 更新 Visitor 档案：仅按实际新增 PV 累加 visit_count，并用去重 sites 数组精确维护 site_count
		await client.query(
			`INSERT INTO ${T_VISITOR} (
				id, vid, first_seen, last_seen, visit_count, site_count, primary_site,
				first_referrer, last_referrer, first_ip, last_ip, first_region, last_region, first_uid, last_uid, profile_json
			) VALUES ($1, $2, NOW(), NOW(), $3, 1, $4::text, $5, $5, $6, $6, $7, $7, $8, $8, jsonb_build_object('sites', jsonb_build_array($4::text)))
			ON CONFLICT (vid) DO UPDATE SET
				last_seen = NOW(),
				visit_count = ${T_VISITOR}.visit_count + $3,
				site_count = (
					SELECT COUNT(DISTINCT s)::int
					FROM jsonb_array_elements_text(
						COALESCE(${T_VISITOR}.profile_json->'sites', '[]'::jsonb) || jsonb_build_array($4::text)
					) AS s
				),
				profile_json = jsonb_set(
					COALESCE(${T_VISITOR}.profile_json, '{}'::jsonb),
					'{sites}',
					(
						SELECT COALESCE(jsonb_agg(DISTINCT s), '[]'::jsonb)
						FROM jsonb_array_elements_text(
							COALESCE(${T_VISITOR}.profile_json->'sites', '[]'::jsonb) || jsonb_build_array($4::text)
						) AS s
					)
				),
				last_referrer = COALESCE(NULLIF(EXCLUDED.last_referrer, ''), ${T_VISITOR}.last_referrer),
				last_ip = COALESCE(NULLIF(EXCLUDED.last_ip, ''), ${T_VISITOR}.last_ip),
				last_region = COALESCE(NULLIF(EXCLUDED.last_region, '未知'), ${T_VISITOR}.last_region),
				first_uid = COALESCE(${T_VISITOR}.first_uid, EXCLUDED.first_uid),
				last_uid = COALESCE(EXCLUDED.last_uid, ${T_VISITOR}.last_uid),
				updated_at = NOW()`,
			[new_pulse_id(), primaryEvent.vid, newPvCount, primaryEvent.domain, primaryEvent.refDomain, ip, ipRegion, authUser?.uid || null],
		)

		// 5. 更新 Device 档案
		if (primaryEvent.did) {
			await client.query(
				`INSERT INTO ${T_DEVICE} (
					id, did, fp, hw_fp, fp_version, browser, browser_version, os, os_version,
					device_type, screen, gpu_renderer, language, timezone
				) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
				ON CONFLICT (did) DO UPDATE SET
					fp = COALESCE(NULLIF(EXCLUDED.fp, ''), ${T_DEVICE}.fp),
					hw_fp = COALESCE(NULLIF(EXCLUDED.hw_fp, ''), ${T_DEVICE}.hw_fp),
					fp_version = EXCLUDED.fp_version,
					browser = EXCLUDED.browser,
					browser_version = EXCLUDED.browser_version,
					os = EXCLUDED.os,
					os_version = EXCLUDED.os_version,
					device_type = EXCLUDED.device_type,
					screen = COALESCE(NULLIF(EXCLUDED.screen, ''), ${T_DEVICE}.screen),
					gpu_renderer = COALESCE(NULLIF(EXCLUDED.gpu_renderer, ''), ${T_DEVICE}.gpu_renderer),
					last_seen = NOW(),
					updated_at = NOW()`,
				[
					new_pulse_id(),
					primaryEvent.did,
					primaryEvent.fp,
					primaryEvent.hwFp,
					primaryEvent.fpVersion,
					uaInfo.browser,
					uaInfo.browserVersion,
					uaInfo.os,
					uaInfo.osVersion,
					uaInfo.deviceType,
					primaryEvent.screen,
					primaryEvent.gpuRenderer,
					primaryEvent.language,
					primaryEvent.timezone,
				],
			)
		}

		// 6. 更新 Session 档案（按实际新增 PV 累加 visit_count，按同 sid 流水汇总精确累加 active_ms）
		if (primaryEvent.sid) {
			const maxActive = Math.max(...visits.map(v => v.activeMs || v.visibleMs || 0), 0)
			const lastPath = visits[visits.length - 1]?.path || '/'
			await client.query(
				`INSERT INTO ${T_SESSION} (
					id, sid, vid, did, site_id, uid, visit_count, active_ms, entry_path, exit_path, referrer
				) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
				ON CONFLICT (sid) DO UPDATE SET
					last_seen_at = NOW(),
					ended_at = NULL,
					site_id = EXCLUDED.site_id,
					uid = COALESCE(${T_SESSION}.uid, EXCLUDED.uid),
					visit_count = ${T_SESSION}.visit_count + $7,
					active_ms = GREATEST(
						COALESCE((SELECT SUM(active_ms)::int FROM ${T_VISIT} WHERE sid = EXCLUDED.sid), 0),
						${T_SESSION}.active_ms,
						$8
					),
					entry_path = CASE WHEN ${T_SESSION}.visit_count = 0 THEN EXCLUDED.entry_path ELSE ${T_SESSION}.entry_path END,
					exit_path = EXCLUDED.exit_path,
					updated_at = NOW()`,
				[
					new_pulse_id(),
					primaryEvent.sid,
					primaryEvent.vid,
					primaryEvent.did,
					site.id,
					authUser?.uid || null,
					newPvCount,
					maxActive,
					primaryEvent.path,
					lastPath,
					primaryEvent.referrer,
				],
			)
		}

		// 7. 更新站点活跃计数（按实际新增 PV 累加 total_visits）
		await client.query(
			`UPDATE ${T_SITE}
			 SET total_visits = total_visits + $2,
			     last_active_at = NOW(),
			     last_sdk_version = $3,
			     updated_at = NOW()
			 WHERE id = $1`,
			[site.id, newPvCount, sdkVersion],
		)

		// 8. 已验证账号身份关联（仅新增 PV 时累加 hit_count，避免同一页面反复 leave 虚增）
		if (authUser?.uid && newPvCount > 0) {
			await upsert_authenticated_identities_async(client, {
				uid: authUser.uid,
				username: authUser.username,
				vid: primaryEvent.vid,
				did: primaryEvent.did,
				fp: primaryEvent.fp,
				hwFp: primaryEvent.hwFp,
				ip,
				ipPrefix,
			})
		}

		await client.query('COMMIT')
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}

	// 仅在新增真实 PV 时累加标签命中并触发观察名单告警，防止切后台/离页 leave 虚增命中次数
	if (newPvCount > 0) {
		await check_watch_tags_async({
			domain: primaryEvent.domain,
			subApp: visits[0]?.subApp || primaryEvent.subApp,
			path: primaryEvent.path,
			ip,
			ipPrefix,
			vid: primaryEvent.vid,
			did: primaryEvent.did,
			fp: primaryEvent.fp,
			uid: authUser?.uid || '',
		}).catch(() => {})
	}

	return {
		accepted: visits.length,
		inserted: newPvCount,
		site_id: site.id,
	}
}

async function check_watch_tags_async(ctx) {
	const pairs = [
		['domain', ctx.domain],
		['ip', ctx.ip],
		['ip_prefix', ctx.ipPrefix],
		['vid', ctx.vid],
		['did', ctx.did],
		['fp', ctx.fp],
		['uid', ctx.uid],
	].filter(([, val]) => Boolean(val))

	if (!pairs.length) return

	const { rows: matched } = await db.query(
		`UPDATE ${T_TAG}
		 SET hit_count = hit_count + 1,
		     last_hit_at = NOW(),
		     updated_at = NOW()
		 WHERE (target_type, target_value) IN (${pairs.map((_, i) => `($${i * 2 + 1}, $${i * 2 + 2})`).join(',')})
		 RETURNING *`,
		pairs.flat(),
	)

	const watchTags = (matched || []).filter(t => t.is_watch)
	if (!watchTags.length) return

	let defaultWebhook = ''
	if (watchTags.some(t => !t.webhook_url)) {
		const { rows: setRows } = await db
			.query(`SELECT value FROM ${T_SETTING} WHERE key = 'default_webhook_url' LIMIT 1`)
			.catch(() => ({ rows: [] }))
		defaultWebhook = typeof setRows?.[0]?.value === 'string' ? setRows[0].value.trim() : ''
	}

	for (const tag of watchTags) {
		const cooldownMs = (Number(tag.cooldown_sec) || 300) * 1000
		if (tag.last_notified_at && Date.now() - new Date(tag.last_notified_at).getTime() < cooldownMs) {
			continue
		}

		await upsert_notification_async({
			appCode: 'pulse',
			category: 'watch_hit',
			severity: 'warning',
			title: `观察名单命中：${tag.tag_name}`,
			content: `${tag.target_type}=${tag.target_value} 访问 ${ctx.domain}${ctx.path}`,
			dedupeKey: `pulse:watch:${tag.id}`,
			metadata: { tag_id: tag.id, domain: ctx.domain, path: ctx.path, ip: ctx.ip },
			push: false,
		}).catch(() => {})

		let notifyStatus = 'skipped'
		let notifyError = ''
		const rawWebhook = String(tag.webhook_url || defaultWebhook || '').trim()
		if (rawWebhook) {
			try {
				const safeWebhook = validate_webhook_url(rawWebhook)
				const resp = await fetch(safeWebhook, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						event: 'pulse_watch_hit',
						tag_name: tag.tag_name,
						target_type: tag.target_type,
						target_value: tag.target_value,
						domain: ctx.domain,
						sub_app: ctx.subApp,
						path: ctx.path,
						ip: ctx.ip,
					}),
					signal: AbortSignal.timeout(1500),
				})
				notifyStatus = resp.ok ? 'success' : `http_${resp.status}`
			} catch (err) {
				notifyStatus = 'failed'
				notifyError = String(err?.message || 'Webhook 请求失败').slice(0, 300)
			}
		}

		await db.query(
			`UPDATE ${T_TAG}
			 SET last_notified_at = NOW(),
			     last_notify_status = $2,
			     last_notify_error = $3,
			     updated_at = NOW()
			 WHERE id = $1`,
			[tag.id, notifyStatus, notifyError],
		)
	}
}
