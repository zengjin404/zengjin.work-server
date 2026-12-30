import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone.js'
import utc from 'dayjs/plugin/utc.js'
import crypto from 'node:crypto'

import base from '#api_util/base.js'

import {
	EVENT_TYPES,
	MAX_EVENTS_PER_BATCH,
	MAX_EXTRA_JSON_BYTES,
	MAX_PAYLOAD_BYTES,
	MAX_QUERY_LIMIT,
	MAX_TIME_RANGE_DAYS,
	PAGE_STATUSES,
	SENSITIVE_QUERY_KEYS,
} from './constants.js'

dayjs.extend(utc)
dayjs.extend(timezone)

export class PulsePayloadError extends Error {
	constructor(message, statusCode = 400) {
		super(message)
		this.name = 'PulsePayloadError'
		this.statusCode = statusCode
	}
}

/** 生成 18 位并发安全唯一 ID */
export function new_pulse_id() {
	return `${base.getId()}${crypto.randomBytes(3).toString('hex')}`
}

/** 格式化为 Asia/Shanghai 时间字符串 */
export function format_shanghai_time(val) {
	if (!val) return ''
	const d = dayjs(val)
	if (!d.isValid()) return ''
	return d.tz('Asia/Shanghai').format('YYYY-MM-DD HH:mm:ss')
}

export function clamp_int(val, min, max, fallback = min) {
	const num = Number(val)
	if (!Number.isFinite(num)) return fallback
	return Math.min(max, Math.max(min, Math.round(num)))
}

export function sanitize_text(val, maxLen = 255) {
	if (val == null) return ''
	return String(val).trim().slice(0, maxLen)
}

/** 规范化域名：小写、去协议/路径/端口 */
export function normalize_domain(rawDomain = '') {
	let str = String(rawDomain || '')
		.trim()
		.toLowerCase()
	if (!str) return ''
	str = str.replace(/^https?:\/\//, '')
	str = str.split('/')[0].split('?')[0].split('#')[0]
	// 处理 IPv6 [::1]:8080 或普通 host:port
	if (str.startsWith('[')) {
		const idx = str.indexOf(']')
		if (idx > 0) str = str.slice(1, idx)
	} else {
		str = str.split(':')[0]
	}
	if (!str || str.length > 255 || /[\s\\<>'"]/.test(str)) return ''
	return str
}

/** 规范化路径与查询串，剥离敏感参数 */
export function sanitize_path_and_query(rawPath = '/', rawQuery = '') {
	let path = String(rawPath || '/').trim()
	if (!path.startsWith('/')) path = '/' + path
	path = path.replace(/\/{2,}/g, '/').slice(0, 512) || '/'

	const segments = path.split('/').filter(Boolean)
	const subApp = segments[0] ? segments[0].slice(0, 64) : '__root__'

	let queryStr = String(rawQuery || '').trim()
	if (queryStr.startsWith('?')) queryStr = queryStr.slice(1)
	if (queryStr) {
		try {
			const params = new URLSearchParams(queryStr)
			for (const key of [...params.keys()]) {
				const lower = key.toLowerCase()
				if (SENSITIVE_QUERY_KEYS.has(lower) || /token|secret|password|passwd|auth|ticket/i.test(lower)) {
					params.delete(key)
				}
			}
			queryStr = params.toString().slice(0, 1024)
		} catch {
			queryStr = ''
		}
	}

	return { path, subApp, query: queryStr }
}

/** 过滤 referrer 中的敏感参数并提取 ref_domain */
export function sanitize_referrer(rawRef = '') {
	const text = String(rawRef || '').trim()
	if (!text) return { referrer: '', refDomain: '' }
	try {
		const url = new URL(text)
		for (const key of [...url.searchParams.keys()]) {
			const lower = key.toLowerCase()
			if (SENSITIVE_QUERY_KEYS.has(lower) || /token|secret|password|passwd|auth|ticket/i.test(lower)) {
				url.searchParams.delete(key)
			}
		}
		url.hash = ''
		return {
			referrer: url.toString().slice(0, 1024),
			refDomain: normalize_domain(url.hostname),
		}
	} catch {
		return { referrer: text.slice(0, 1024), refDomain: '' }
	}
}

/** 校验并清洗自定义 extra_json（含嵌套深度、键数、敏感键与 2KB 上限） */
export function sanitize_extra_json(raw, depth = 0) {
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
	if (depth > 2) throw new PulsePayloadError('扩展属性嵌套深度超出限制')
	const out = {}
	let count = 0
	for (const [k, v] of Object.entries(raw)) {
		if (count >= 20) break
		if (!/^[a-zA-Z0-9_.-]{1,48}$/.test(k)) continue
		if (/^(uid|user_id|token|access_token|refresh_token|password|pwd|secret|authorization|cookie)$/i.test(k)) continue
		if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
			out[k] = typeof v === 'string' ? v.slice(0, 256) : v
			count++
		} else if (Array.isArray(v)) {
			out[k] = v.slice(0, 10).map(item => (typeof item === 'string' ? item.slice(0, 128) : String(item).slice(0, 64)))
			count++
		} else if (typeof v === 'object') {
			out[k] = sanitize_extra_json(v, depth + 1)
			count++
		}
	}
	if (depth === 0) {
		const serialized = JSON.stringify(out)
		if (Buffer.byteLength(serialized, 'utf8') > MAX_EXTRA_JSON_BYTES) {
			throw new PulsePayloadError('扩展属性超出 2KB 限制')
		}
	}
	return out
}

/** 解析并校验批量采集请求体（兼容 JSON 对象及 text/plain 字符串） */
export function parse_and_validate_collect_payload(rawBody) {
	let body = rawBody
	if (typeof rawBody === 'string') {
		if (Buffer.byteLength(rawBody, 'utf8') > MAX_PAYLOAD_BYTES) {
			throw new PulsePayloadError('请求体超出 16KB 限制', 413)
		}
		try {
			body = JSON.parse(rawBody)
		} catch {
			throw new PulsePayloadError('采集载荷 JSON 格式无效')
		}
	} else if (body && typeof body === 'object') {
		if (Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_PAYLOAD_BYTES) {
			throw new PulsePayloadError('请求体超出 16KB 限制', 413)
		}
	} else {
		throw new PulsePayloadError('缺少采集载荷')
	}

	if (!body || typeof body !== 'object' || Array.isArray(body)) {
		throw new PulsePayloadError('采集载荷格式错误')
	}

	const siteKey = sanitize_text(body.site_key || body.siteKey || '', 64) || 'auto'
	if (!/^[a-zA-Z0-9_-]{2,64}$/.test(siteKey)) {
		throw new PulsePayloadError('site_key 无效')
	}

	const sdkVersion = sanitize_text(body.sdk_version || body.sdkVersion || '1.0.0', 32)

	if (!Array.isArray(body.events) || body.events.length === 0) {
		throw new PulsePayloadError('events 不能为空')
	}
	if (body.events.length > MAX_EVENTS_PER_BATCH) {
		throw new PulsePayloadError(`单批事件数量不能超过 ${MAX_EVENTS_PER_BATCH}`)
	}

	const events = body.events.map((ev, index) => {
		if (!ev || typeof ev !== 'object' || Array.isArray(ev)) {
			throw new PulsePayloadError(`事件[${index}]格式无效`)
		}
		const type = sanitize_text(ev.type || 'enter', 24)
		if (!EVENT_TYPES.includes(type)) {
			throw new PulsePayloadError(`不支持的事件类型: ${type}`)
		}

		const id = sanitize_text(ev.id || '', 32)
		if (!id || !/^[a-zA-Z0-9_-]{8,32}$/.test(id)) {
			throw new PulsePayloadError(`事件[${index}] id 无效`)
		}

		const vid = sanitize_text(ev.vid || '', 64)
		if (!vid || !/^[a-zA-Z0-9_-]{8,64}$/.test(vid)) {
			throw new PulsePayloadError(`事件[${index}] vid 无效`)
		}

		const did = sanitize_text(ev.did || '', 64)
		const sid = sanitize_text(ev.sid || '', 64)
		const domain = normalize_domain(ev.domain || '')
		if (!domain) {
			throw new PulsePayloadError(`事件[${index}] domain 无效`)
		}

		const protocol = sanitize_text(ev.protocol || 'https', 16)
			.replace(/:$/, '')
			.toLowerCase()
		const { path, subApp: parsedSubApp, query } = sanitize_path_and_query(ev.path || '/', ev.query || '')
		const explicitSubApp = sanitize_text(ev.sub_app || ev.subApp || '', 64)
		const subApp = explicitSubApp || parsedSubApp
		const { referrer, refDomain } = sanitize_referrer(ev.referrer || '')

		const createdAt = ev.created_at ? new Date(Number(ev.created_at) || ev.created_at) : new Date()
		const nowMs = Date.now()
		const rawMs = createdAt.getTime()
		// 防止异常客户端时钟污染时间线：超前 5 分钟或滞后超过 24 小时均回落服务器当前时间
		const safeCreatedAt = Number.isNaN(rawMs) || rawMs > nowMs + 5 * 60 * 1000 || rawMs < nowMs - 24 * 60 * 60 * 1000 ? new Date(nowMs) : createdAt

		const pageStatus = PAGE_STATUSES.includes(ev.page_status) ? ev.page_status : 'active'

		return {
			type,
			id,
			vid,
			did,
			sid,
			domain,
			protocol: protocol === 'http' || protocol === 'https' ? protocol : 'https',
			subApp,
			path,
			query,
			title: sanitize_text(ev.title || '', 120),
			referrer,
			refDomain,
			fp: sanitize_text(ev.fp || '', 64),
			hwFp: sanitize_text(ev.hw_fp || ev.hwFp || '', 64),
			fpVersion: sanitize_text(ev.fp_version || ev.fpVersion || 'v1', 16),
			screen: sanitize_text(ev.screen || '', 32),
			dpr: Number.isFinite(Number(ev.dpr)) ? Math.min(10, Math.max(0.5, Number(ev.dpr))) : 1,
			language: sanitize_text(ev.language || '', 32),
			timezone: sanitize_text(ev.timezone || '', 64),
			gpuRenderer: sanitize_text(ev.gpu_renderer || ev.gpuRenderer || '', 255),
			hardwareConcurrency: clamp_int(ev.hardware_concurrency ?? ev.hardwareConcurrency ?? 0, 0, 256, 0),
			deviceMemory: Number.isFinite(Number(ev.device_memory ?? ev.deviceMemory))
				? Math.min(1024, Math.max(0, Number(ev.device_memory ?? ev.deviceMemory)))
				: 0,
			networkType: sanitize_text(ev.network_type || ev.networkType || '', 32),
			geoLat: Number.isFinite(Number(ev.geo_lat)) ? Number(ev.geo_lat) : null,
			geoLng: Number.isFinite(Number(ev.geo_lng)) ? Number(ev.geo_lng) : null,
			geoAccuracy: Number.isFinite(Number(ev.geo_accuracy)) ? Number(ev.geo_accuracy) : null,
			geoSource: sanitize_text(ev.geo_source || '', 32),
			createdAt: safeCreatedAt,
			visibleMs: clamp_int(ev.visible_ms ?? ev.visibleMs ?? 0, 0, 86400000, 0),
			activeMs: clamp_int(ev.active_ms ?? ev.activeMs ?? 0, 0, 86400000, 0),
			durationMs: clamp_int(ev.duration_ms ?? ev.durationMs ?? 0, 0, 86400000, 0),
			scrollPct: clamp_int(ev.scroll_pct ?? ev.scrollPct ?? 0, 0, 100, 0),
			clicks: clamp_int(ev.clicks ?? 0, 0, 100000, 0),
			pageStatus,
			eventName: sanitize_text(ev.event_name || ev.eventName || '', 64),
			extraJson: sanitize_extra_json(ev.extra || ev.extra_json || {}),
		}
	})

	const uniqueDomains = new Set(events.map(ev => ev.domain))
	if (uniqueDomains.size > 1) {
		throw new PulsePayloadError('同批事件不允许混传多个域名', 400)
	}

	return { siteKey, sdkVersion, events }
}

/** 拆分多值筛选条件（支持逗号、空格、换行） */
export function split_multi_values(raw, maxItems = 100) {
	if (Array.isArray(raw)) {
		return [...new Set(raw.map(v => String(v || '').trim()).filter(Boolean))].slice(0, maxItems)
	}
	if (!raw) return []
	return [
		...new Set(
			String(raw)
				.split(/[\s,，\n\r]+/)
				.map(v => v.trim())
				.filter(Boolean),
		),
	].slice(0, maxItems)
}

/** 校验管理端分页与时间范围 */
export function sanitize_admin_range(query = {}) {
	const page = clamp_int(query.page ?? query.current ?? 1, 1, 10000, 1)
	const size = clamp_int(query.size ?? query.pageSize ?? 20, 1, MAX_QUERY_LIMIT, 20)

	const now = dayjs().tz('Asia/Shanghai')
	let start = query.startTime ? dayjs(query.startTime) : now.subtract(6, 'day').startOf('day')
	let end = query.endTime ? dayjs(query.endTime) : now.endOf('day')

	if (!start.isValid()) start = now.subtract(6, 'day').startOf('day')
	if (!end.isValid()) end = now.endOf('day')

	if (end.diff(start, 'day') > MAX_TIME_RANGE_DAYS) {
		start = end.subtract(MAX_TIME_RANGE_DAYS, 'day')
	}

	return {
		page,
		size,
		offset: (page - 1) * size,
		startAt: start.toDate(),
		endAt: end.toDate(),
	}
}

/** 校验 Webhook URL，拦截非法协议与内网/元数据 SSRF 地址 */
export function validate_webhook_url(rawUrl = '') {
	const text = sanitize_text(rawUrl, 512)
	if (!text) return ''
	let parsed = null
	try {
		parsed = new URL(text)
	} catch {
		throw new PulsePayloadError('Webhook 地址格式无效', 400)
	}
	if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
		throw new PulsePayloadError('Webhook 仅支持 http/https 协议', 400)
	}
	const host = normalize_domain(parsed.hostname)
	if (
		!host ||
		host === 'localhost' ||
		host === '0.0.0.0' ||
		host === '::1' ||
		host.endsWith('.local') ||
		host.endsWith('.internal') ||
		/^127\./.test(host) ||
		/^10\./.test(host) ||
		/^192\.168\./.test(host) ||
		/^169\.254\./.test(host) ||
		/^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
		/^(fc|fd|fe80)/i.test(host)
	) {
		throw new PulsePayloadError('Webhook 地址不允许指向内网或本地地址', 400)
	}
	return text
}
