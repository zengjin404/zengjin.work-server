import { hashToken } from '#api_util/crypto.js'
import db from '#api_util/db.js'
import { verifyAccessToken } from '#api_util/jwt.js'
import { hit_rate_limit_async } from '#api_util/notification_store.js'

import {
	IDENTITY_STATUSES,
	MAIN_SITE_ALIAS_DOMAINS,
	MAIN_SITE_DOMAIN,
	T_DEVICE,
	T_IDENTITY,
	T_SESSION,
	T_VISIT,
	T_VISITOR,
} from './constants.js'
import { extract_client_ip } from './parser.js'
import { PulsePayloadError, format_shanghai_time, new_pulse_id, normalize_domain, sanitize_text } from './validation.js'

/** 校验请求是否来自受信任的主站同源（用于限制 refreshToken Cookie 兜底） */
export function is_trusted_main_origin(req) {
	const rawOrigin = String(req?.headers?.origin || req?.headers?.Origin || '').trim()
	const rawReferer = String(req?.headers?.referer || req?.headers?.Referer || '').trim()
	const sourceUrl = rawOrigin || rawReferer
	if (!sourceUrl) return false
	try {
		const host = normalize_domain(new URL(sourceUrl).hostname)
		if (!host) return false
		const trusted = new Set([MAIN_SITE_DOMAIN, ...MAIN_SITE_ALIAS_DOMAINS])
		for (const item of String(process.env.PULSE_TRUSTED_ORIGINS || '').split(',')) {
			const clean = normalize_domain(item)
			if (clean) trusted.add(clean)
		}
		if (process.env.NODE_ENV === 'development') {
			trusted.add('localhost')
			trusted.add('127.0.0.1')
		}
		return trusted.has(host)
	} catch {
		return false
	}
}

function read_cookie(req, name) {
	const raw = req?.headers?.cookie || ''
	for (const part of raw.split(';')) {
		const [k, ...rest] = part.trim().split('=')
		if (k === name) return rest.join('=')
	}
	return ''
}

/**
 * 严格验证当前请求对应的真实登录用户（禁止 ignoreExpiration）
 * 优先校验 Access Token；仅在 allowRefreshFallback=true（如 /api/pulse/identify）时兜底校验 HttpOnly refreshToken
 */
export async function verify_auth_user_async(req, rawToken = '', { allowRefreshFallback = false } = {}) {
	let token = String(rawToken || '').trim()
	if (!token) {
		const authHeader = req?.headers?.authorization || req?.headers?.Authorization || ''
		if (authHeader.startsWith('Bearer ')) token = authHeader.slice(7).trim()
	}

	if (token) {
		try {
			const decoded = verifyAccessToken(token)
			if (decoded?.userId) {
				const { rows } = await db.query(`SELECT id, username, status FROM base_user WHERE id = $1 LIMIT 1`, [decoded.userId])
				const user = rows?.[0]
				if (user && Number(user.status) === 1) {
					return { uid: String(user.id), username: String(user.username || '') }
				}
			}
		} catch {
			// Token 过期或无效时按未登录处理，不抛异常阻塞采集
		}
	}

	if (allowRefreshFallback && is_trusted_main_origin(req)) {
		const refreshToken = read_cookie(req, 'refreshToken')
		if (refreshToken) {
			try {
				const tokenHash = hashToken(refreshToken)
				const { rows } = await db.query(
					`SELECT u.id, u.username, u.status
					 FROM base_user_session s
					 JOIN base_user u ON u.id = s.user_id
					 WHERE s."refreshTokenHash" = $1
					   AND s."revokeTime" IS NULL
					   AND s."expireTime" > NOW()
					 LIMIT 1`,
					[tokenHash],
				)
				const user = rows?.[0]
				if (user && Number(user.status) === 1) {
					return { uid: String(user.id), username: String(user.username || '') }
				}
			} catch {
				// ignore
			}
		}
	}

	return null
}

/**
 * 写入已验证的身份关联（绝不覆盖人工否定 status='rejected'）
 */
export async function upsert_authenticated_identities_async(client, { uid, username, vid, did, fp, hwFp, ip, ipPrefix }) {
	if (!uid) return
	const features = []
	if (vid) features.push(['vid', vid, 1.0, 'authenticated', 'confirmed', 'auth'])
	if (did) features.push(['did', did, 0.9, 'same_device', 'confirmed', 'auth'])
	if (fp) features.push(['fp', fp, 0.7, 'fingerprint_match', 'suspected', 'auto'])
	if (hwFp) features.push(['hw_fp', hwFp, 0.65, 'fingerprint_match', 'suspected', 'auto'])
	if (ip) features.push(['ip', ip, 0.35, 'network_match', 'suspected', 'auto'])
	if (ipPrefix) features.push(['ip_prefix', ipPrefix, 0.2, 'network_match', 'suspected', 'auto'])

	if (!features.length) return

	for (const [featureType, featureValue, confidence, evidence, status, source] of features) {
		await client.query(
			`INSERT INTO ${T_IDENTITY}
				(id, uid, username_snapshot, feature_type, feature_value, confidence, evidence, status, hit_count, source)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 1, $9)
			 ON CONFLICT (uid, feature_type, feature_value) DO UPDATE SET
				username_snapshot = EXCLUDED.username_snapshot,
				hit_count = ${T_IDENTITY}.hit_count + 1,
				last_seen = NOW(),
				updated_at = NOW(),
				confidence = CASE
					WHEN ${T_IDENTITY}.status = 'rejected' THEN ${T_IDENTITY}.confidence
					WHEN ${T_IDENTITY}.source = 'manual' THEN ${T_IDENTITY}.confidence
					ELSE GREATEST(${T_IDENTITY}.confidence, EXCLUDED.confidence)
				END,
				status = CASE
					WHEN ${T_IDENTITY}.status = 'rejected' THEN 'rejected'
					WHEN ${T_IDENTITY}.source = 'manual' THEN ${T_IDENTITY}.status
					ELSE EXCLUDED.status
				END`,
			[new_pulse_id(), uid, username, featureType, featureValue, confidence, evidence, status, source],
		)
	}
}

/**
 * 显式身份关联接口：独立幂等，支持先于或晚于 enter 调用
 */
export async function identify_visitor_async(req, body = {}) {
	const { ip } = extract_client_ip(req)
	const allowed = await hit_rate_limit_async('pulse-identify-min', `ip:${ip || 'unknown'}`, 60, 60000).catch(() => true)
	if (!allowed) {
		throw new PulsePayloadError('请求过于频繁', 429)
	}

	if (!body || typeof body !== 'object' || Array.isArray(body)) {
		throw new PulsePayloadError('身份关联载荷格式错误', 400)
	}

	const vid = sanitize_text(body.vid || '', 64)
	if (!vid || !/^[a-zA-Z0-9_-]{8,64}$/.test(vid)) {
		throw new PulsePayloadError('vid 无效', 400)
	}

	const did = sanitize_text(body.did || '', 64)
	const sid = sanitize_text(body.sid || '', 64)
	if (sid && !/^[a-zA-Z0-9_-]{8,64}$/.test(sid)) {
		throw new PulsePayloadError('sid 无效', 400)
	}
	const fp = sanitize_text(body.fp || '', 64)
	const hwFp = sanitize_text(body.hw_fp || body.hwFp || '', 64)
	const domain = normalize_domain(body.domain || '')

	const authUser = await verify_auth_user_async(req, body.token || '', { allowRefreshFallback: true })
	if (!authUser) {
		return { authenticated: false, uid: null }
	}

	await upsert_authenticated_identities_async(db, {
		uid: authUser.uid,
		username: authUser.username,
		vid,
		did,
		fp,
		hwFp,
	})

	// 独立幂等创建/更新访客档案（不增加 visit_count）
	await db.query(
		`INSERT INTO ${T_VISITOR} (id, vid, first_uid, last_uid, visit_count, site_count, primary_site)
		 VALUES ($1, $2, $3, $3, 0, 0, $4)
		 ON CONFLICT (vid) DO UPDATE SET
			first_uid = COALESCE(${T_VISITOR}.first_uid, EXCLUDED.first_uid),
			last_uid = EXCLUDED.last_uid,
			updated_at = NOW()`,
		[new_pulse_id(), vid, authUser.uid, domain],
	)

	// 独立幂等创建/更新会话档案（使先 identify 后 enter 的同会话访问可继承 uid）
	if (sid) {
		await db.query(
			`INSERT INTO ${T_SESSION} (id, sid, vid, did, site_id, uid, visit_count)
			 VALUES ($1, $2, $3, $4, 'pulse_site_main', $5, 0)
			 ON CONFLICT (sid) DO UPDATE SET
				uid = CASE WHEN ${T_SESSION}.vid = EXCLUDED.vid THEN EXCLUDED.uid ELSE ${T_SESSION}.uid END,
				updated_at = NOW()`,
			[new_pulse_id(), sid, vid, did, authUser.uid],
		)

		// 仅回填同 sid + 同 vid (+ 同 domain) 的未关联流水，防止伪造 sid 认领他人会话
		if (domain) {
			await db.query(
				`UPDATE ${T_VISIT}
				 SET uid = $1, username_snapshot = $2, updated_at = NOW()
				 WHERE sid = $3 AND vid = $4 AND domain = $5 AND uid IS NULL`,
				[authUser.uid, authUser.username, sid, vid, domain],
			)
		} else {
			await db.query(
				`UPDATE ${T_VISIT}
				 SET uid = $1, username_snapshot = $2, updated_at = NOW()
				 WHERE sid = $3 AND vid = $4 AND uid IS NULL`,
				[authUser.uid, authUser.username, sid, vid],
			)
		}
	}

	return {
		authenticated: true,
		uid: authUser.uid,
		username: authUser.username,
	}
}

/**
 * 计算并返回某实体的可解释身份关联网络（L1~L4）
 */
export async function compute_entity_relations_async(targetType, targetValue) {
	const nodesMap = new Map()
	const links = []
	const addNode = (type, value, label = value, extra = {}) => {
		const key = `${type}:${value}`
		if (!nodesMap.has(key)) {
			nodesMap.set(key, { id: key, type, value, label, ...extra })
		}
		return key
	}

	const rootKey = addNode(targetType, targetValue, targetValue, { root: true })

	if (targetType === 'uid') {
		const { rows } = await db.query(`SELECT * FROM ${T_IDENTITY} WHERE uid = $1 ORDER BY confidence DESC, last_seen DESC LIMIT 100`, [targetValue])
		for (const r of rows) {
			const targetKey = addNode(r.feature_type, r.feature_value)
			links.push({
				id: r.id,
				source: rootKey,
				target: targetKey,
				relation_type: r.evidence,
				confidence: Number(r.confidence),
				level: Number(r.confidence) >= 0.9 ? 'L1' : Number(r.confidence) >= 0.7 ? 'L2' : Number(r.confidence) >= 0.5 ? 'L3' : 'L4',
				status: r.status,
				evidence: [r.evidence, `命中 ${r.hit_count} 次`],
				first_seen: format_shanghai_time(r.first_seen),
				last_seen: format_shanghai_time(r.last_seen),
			})
		}
	} else {
		// 先查 pulse_identity 关联的账号
		const { rows: idRows } = await db.query(
			`SELECT * FROM ${T_IDENTITY} WHERE feature_type = $1 AND feature_value = $2 ORDER BY confidence DESC LIMIT 50`,
			[targetType, targetValue],
		)
		for (const r of idRows) {
			const uidKey = addNode('uid', r.uid, r.username_snapshot || r.uid)
			links.push({
				id: r.id,
				source: uidKey,
				target: rootKey,
				relation_type: r.evidence,
				confidence: Number(r.confidence),
				level: Number(r.confidence) >= 0.9 ? 'L1' : Number(r.confidence) >= 0.7 ? 'L2' : Number(r.confidence) >= 0.5 ? 'L3' : 'L4',
				status: r.status,
				evidence: [r.evidence, `命中 ${r.hit_count} 次`],
				first_seen: format_shanghai_time(r.first_seen),
				last_seen: format_shanghai_time(r.last_seen),
			})
		}

		// 再从最近访问流水中补充同会话/同设备/同IP的可解释关联（仅作 L2-L4 疑似展示，不自动合并账号）
		const colMap = { vid: 'vid', did: 'did', fp: 'fp', ip: 'ip', ip_prefix: 'ip_prefix' }
		const col = colMap[targetType]
		if (col) {
			const { rows: coRows } = await db.query(
				`SELECT vid, did, fp, ip, ip_prefix, MIN(created_at) AS first_seen, MAX(created_at) AS last_seen, COUNT(*)::int AS cnt
				 FROM ${T_VISIT}
				 WHERE ${col} = $1
				 GROUP BY vid, did, fp, ip, ip_prefix
				 ORDER BY last_seen DESC
				 LIMIT 25`,
				[targetValue],
			)
			for (const row of coRows) {
				if (row.vid && targetType !== 'vid') {
					const k = addNode('vid', row.vid)
					links.push({
						source: rootKey,
						target: k,
						relation_type: 'same_visitor',
						confidence: 0.85,
						level: 'L2',
						status: 'suspected',
						evidence: [`共现访问 ${row.cnt} 次`],
						first_seen: format_shanghai_time(row.first_seen),
						last_seen: format_shanghai_time(row.last_seen),
					})
				}
				if (row.did && targetType !== 'did') {
					const k = addNode('did', row.did)
					links.push({
						source: rootKey,
						target: k,
						relation_type: 'same_device',
						confidence: 0.8,
						level: 'L2',
						status: 'suspected',
						evidence: [`设备环境共现 ${row.cnt} 次`],
						first_seen: format_shanghai_time(row.first_seen),
						last_seen: format_shanghai_time(row.last_seen),
					})
				}
				if (row.ip && targetType !== 'ip') {
					const k = addNode('ip', row.ip)
					links.push({
						source: rootKey,
						target: k,
						relation_type: 'network_match',
						confidence: 0.35,
						level: 'L4',
						status: 'suspected',
						evidence: [`同 IP 访问 ${row.cnt} 次（仅网络关联）`],
						first_seen: format_shanghai_time(row.first_seen),
						last_seen: format_shanghai_time(row.last_seen),
					})
				}
			}
		}
	}

	const seenLinks = new Set()
	const uniqueLinks = []
	for (const l of links) {
		const k = `${l.source}|${l.target}|${l.relation_type}`
		if (seenLinks.has(k)) continue
		seenLinks.add(k)
		uniqueLinks.push(l)
	}

	return {
		nodes: [...nodesMap.values()],
		links: uniqueLinks,
	}
}

/** 管理端：人工确认/否定/创建身份关联 */
export async function save_identity_admin_async(body = {}) {
	const id = sanitize_text(body.id || '', 32)
	const status = IDENTITY_STATUSES.includes(body.status) ? body.status : 'confirmed'

	if (id) {
		const { rows } = await db.query(
			`UPDATE ${T_IDENTITY}
			 SET status = $2,
			     source = 'manual',
			     confidence = CASE WHEN $2 = 'confirmed' THEN 1.00 WHEN $2 = 'rejected' THEN 0.00 ELSE confidence END,
			     updated_at = NOW()
			 WHERE id = $1
			 RETURNING *`,
			[id, status],
		)
		if (!rows?.length) throw new PulsePayloadError('关联记录不存在', 404)
		return rows[0]
	}

	const uid = sanitize_text(body.uid || '', 40)
	const featureType = sanitize_text(body.feature_type || '', 24)
	const featureValue = sanitize_text(body.feature_value || '', 128)
	if (!uid || !featureType || !featureValue) {
		throw new PulsePayloadError('缺少 uid / feature_type / feature_value')
	}

	const { rows } = await db.query(
		`INSERT INTO ${T_IDENTITY}
			(id, uid, username_snapshot, feature_type, feature_value, confidence, evidence, status, source)
		 VALUES ($1, $2, $3, $4, $5, $6, 'manual', $7, 'manual')
		 ON CONFLICT (uid, feature_type, feature_value) DO UPDATE SET
			status = EXCLUDED.status,
			source = 'manual',
			confidence = EXCLUDED.confidence,
			updated_at = NOW()
		 RETURNING *`,
		[new_pulse_id(), uid, sanitize_text(body.username_snapshot || '', 64), featureType, featureValue, status === 'rejected' ? 0 : 1, status],
	)
	return rows[0]
}

export async function list_identities_admin_async(query = {}) {
	const uid = sanitize_text(query.uid || '', 40)
	const status = sanitize_text(query.status || '', 20)
	const wheres = []
	const binds = []
	if (uid) {
		binds.push(uid)
		wheres.push(`uid = $${binds.length}`)
	}
	if (status && IDENTITY_STATUSES.includes(status)) {
		binds.push(status)
		wheres.push(`status = $${binds.length}`)
	}
	const whereSql = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''
	const { rows } = await db.query(`SELECT * FROM ${T_IDENTITY} ${whereSql} ORDER BY last_seen DESC LIMIT 200`, binds)
	return rows.map(r => ({
		...r,
		first_seen: format_shanghai_time(r.first_seen),
		last_seen: format_shanghai_time(r.last_seen),
	}))
}

export async function delete_identity_admin_async(id) {
	const cleanId = sanitize_text(id, 32)
	if (!cleanId) throw new PulsePayloadError('缺少关联记录 id')
	await db.query(`DELETE FROM ${T_IDENTITY} WHERE id = $1`, [cleanId])
	return true
}
