import net from 'node:net'

import { lookup_ip_region_offline, lookup_ip_region_online_async } from './ip_geo.js'

/**
 * 真实客户端 IP 与 UA 解析器
 */

function read_header(headers, name) {
	if (!headers || typeof headers !== 'object') return ''
	const lower = name.toLowerCase()
	for (const [k, v] of Object.entries(headers)) {
		if (k.toLowerCase() === lower) {
			return Array.isArray(v) ? String(v[0] || '') : String(v || '')
		}
	}
	return ''
}

function safe_decode_uri(str) {
	try {
		return decodeURIComponent(str)
	} catch {
		return str
	}
}

/** 展开完整 8 组 16-bit IPv6 地址；非法返回空串 */
export function expand_ipv6(raw = '') {
	let ip = String(raw || '')
		.trim()
		.toLowerCase()
	if (!net.isIPv6(ip)) return ''
	// 处理 IPv4-mapped IPv6 (如 ::ffff:192.168.1.1)
	const lastColon = ip.lastIndexOf(':')
	const tail = ip.slice(lastColon + 1)
	if (net.isIPv4(tail)) {
		const octets = tail.split('.').map(Number)
		const hi = ((octets[0] << 8) | octets[1]).toString(16)
		const lo = ((octets[2] << 8) | octets[3]).toString(16)
		ip = `${ip.slice(0, lastColon + 1)}${hi}:${lo}`
	}
	const halves = ip.split('::')
	if (halves.length > 2) return ''
	const left = halves[0] ? halves[0].split(':').filter(Boolean) : []
	const right = halves[1] ? halves[1].split(':').filter(Boolean) : []
	const missing = 8 - (left.length + right.length)
	if (missing < 0) return ''
	const full = [...left, ...Array(missing).fill('0'), ...right].map(g => g.padStart(1, '0'))
	return full.length === 8 ? full.join(':') : ''
}

export function normalize_ip(raw = '') {
	let ip = String(raw || '')
		.trim()
		.toLowerCase()
	if (!ip) return ''
	if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) {
		ip = ip.split(':')[0]
	}
	if (ip.startsWith('[') && ip.endsWith(']')) {
		ip = ip.slice(1, -1)
	}
	if (ip.startsWith('::ffff:')) {
		const v4 = ip.slice(7)
		if (net.isIPv4(v4)) return v4
	}
	return net.isIP(ip) ? ip : ''
}

/** 计算 IPv4 /24 或 IPv6 /48 前缀 */
export function compute_ip_prefix(rawIp = '') {
	const ip = normalize_ip(rawIp)
	if (!ip) return ''
	if (net.isIPv4(ip)) {
		const parts = ip.split('.')
		return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`
	}
	if (net.isIPv6(ip)) {
		const expanded = expand_ipv6(ip)
		if (!expanded) return ''
		const groups = expanded.split(':').slice(0, 3)
		return `${groups.join(':')}::/48`
	}
	return ''
}

/** 单一平台检测点（避免业务代码散落平台判断） */
export function detect_runtime_platform() {
	const explicit = String(process.env.PULSE_PLATFORM || '')
		.trim()
		.toLowerCase()
	if (explicit) return explicit
	if (process.env.EDGEONE || process.env.EO_ENV || process.env.EDGEONE_PAGES) return 'edgeone'
	if (process.env.VERCEL) return 'vercel'
	return 'local'
}

/** 解析当前可信代理模式 */
export function resolve_trusted_proxy_mode(override = '') {
	const explicit = String(override || process.env.PULSE_TRUSTED_PROXY || '')
		.trim()
		.toLowerCase()
	if (['edgeone', 'vercel', 'cloudflare', 'none'].includes(explicit)) return explicit
	const platform = detect_runtime_platform()
	if (platform === 'edgeone' || platform === 'vercel') return platform
	return 'none'
}

/**
 * 按可信代理配置解析客户端真实 IP（禁止无条件信任任意 X-Forwarded-For[0]）
 */
export function extract_client_ip(req, trustedProxyOverride = '') {
	const headers = req?.headers || {}
	const mode = resolve_trusted_proxy_mode(trustedProxyOverride)
	const candidates = []

	if (mode === 'edgeone') {
		candidates.push(['eo-connecting-ip', read_header(headers, 'eo-connecting-ip')])
		const eoXff = read_header(headers, 'x-eo-forwarded-for')
			.split(',')
			.map(s => s.trim())
			.filter(Boolean)
		if (eoXff.length) candidates.push(['x-eo-forwarded-for', eoXff[eoXff.length - 1]])
	} else if (mode === 'vercel') {
		const vXff = read_header(headers, 'x-vercel-forwarded-for')
			.split(',')
			.map(s => s.trim())
			.filter(Boolean)
		if (vXff.length) candidates.push(['x-vercel-forwarded-for', vXff[vXff.length - 1]])
		candidates.push(['x-real-ip', read_header(headers, 'x-real-ip')])
	} else if (mode === 'cloudflare') {
		candidates.push(['cf-connecting-ip', read_header(headers, 'cf-connecting-ip')])
	}

	candidates.push(['socket', req?.socket?.remoteAddress || req?.ip || ''])

	for (const [source, rawVal] of candidates) {
		const ip = normalize_ip(rawVal)
		if (ip) {
			return {
				ip,
				ipPrefix: compute_ip_prefix(ip),
				ipSource: source,
			}
		}
	}

	return { ip: '', ipPrefix: '', ipSource: 'unknown' }
}

/** 判断内网/本地 IP 并按可信代理模式读取对应平台地理头（禁止跨平台兜底，异常编码安全降级） */
export function resolve_ip_region(ip = '', headers = {}, trustedProxyOverride = '', eoGeo = null) {
	const normalized = normalize_ip(ip)
	if (!normalized) return '未知'
	if (normalized === '127.0.0.1' || normalized === '::1') return '本地回环'
	if (net.isIPv4(normalized)) {
		const [a, b] = normalized.split('.').map(Number)
		if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
			return '局域网'
		}
	}

	const mode = resolve_trusted_proxy_mode(trustedProxyOverride)
	let country = ''
	let region = ''
	let city = ''

	if (mode === 'edgeone') {
		country = String(eoGeo?.countryName || eoGeo?.countryCodeAlpha2 || '').trim() || read_header(headers, 'eo-ip-country') || read_header(headers, 'eo-client-ipcountry')
		region = String(eoGeo?.regionName || '').trim() || read_header(headers, 'eo-ip-province')
		city = String(eoGeo?.cityName || '').trim() || read_header(headers, 'eo-ip-city')
	} else if (mode === 'vercel') {
		country = read_header(headers, 'x-vercel-ip-country')
		region = read_header(headers, 'x-vercel-ip-country-region')
		city = read_header(headers, 'x-vercel-ip-city')
	} else if (mode === 'cloudflare') {
		country = read_header(headers, 'cf-ipcountry')
	}

	const parts = [country, region, city].map(s => safe_decode_uri(String(s || '').trim())).filter(Boolean)
	if (parts.length) return parts.join(' ')

	const offline = lookup_ip_region_offline(normalized)
	return offline || '未知'
}

/** 异步 IP 归属地解析：优先平台地理头与离线库，仅在均为未知时走内存缓存的在线中文兜底 */
export async function resolve_ip_region_async(ip = '', headers = {}, trustedProxyOverride = '', eoGeo = null) {
	const syncRegion = resolve_ip_region(ip, headers, trustedProxyOverride, eoGeo)
	if (syncRegion && syncRegion !== '未知') return syncRegion
	const normalized = normalize_ip(ip)
	if (!normalized) return '未知'
	const online = await lookup_ip_region_online_async(normalized)
	return online || '未知'
}

/** 轻量 UA 解析（含爬虫与自动化工具分级） */
export function parse_user_agent(ua = '') {
	const raw = String(ua || '')
	let browser = 'unknown'
	let browserVersion = ''
	let os = 'unknown'
	let osVersion = ''
	let deviceType = 'desktop'
	let botType = 'none'
	let isBot = false

	if (/Baiduspider|Googlebot|Bingbot|YandexBot|Sogou|360Spider|Bytespider|DuckDuckBot|Slurp/i.test(raw)) {
		isBot = true
		botType = 'search_engine'
		deviceType = 'bot'
	} else if (/HeadlessChrome|PhantomJS|Puppeteer|Playwright/i.test(raw)) {
		isBot = true
		botType = 'headless'
	} else if (/curl|wget|python-requests|axios|node-fetch|go-http-client|postman/i.test(raw)) {
		isBot = true
		botType = 'automation'
		deviceType = 'bot'
	}

	const browserRules = [
		['Edge', /Edg(?:A|iOS)?\/([\d.]+)/i],
		['WeChat', /MicroMessenger\/([\d.]+)/i],
		['QQBrowser', /QQBrowser\/([\d.]+)/i],
		['Opera', /(?:OPR|Opera)\/([\d.]+)/i],
		['Firefox', /Firefox\/([\d.]+)/i],
		['Chrome', /Chrome\/([\d.]+)/i],
		['Safari', /Version\/([\d.]+).*Safari/i],
	]
	for (const [name, re] of browserRules) {
		const m = raw.match(re)
		if (m) {
			browser = name
			browserVersion = (m[1] || '').slice(0, 32)
			break
		}
	}

	if (/Windows NT ([\d.]+)/i.test(raw)) {
		os = 'Windows'
		const ver = RegExp.$1
		osVersion = ver === '10.0' ? '10/11' : ver
	} else if (/Android ([\d.]+)/i.test(raw)) {
		os = 'Android'
		osVersion = RegExp.$1
	} else if (/iPhone OS ([\d_]+)/i.test(raw) || /iPad; CPU OS ([\d_]+)/i.test(raw)) {
		os = 'iOS'
		osVersion = RegExp.$1.replaceAll('_', '.')
	} else if (/Mac OS X ([\d_]+)/i.test(raw)) {
		os = 'macOS'
		osVersion = RegExp.$1.replaceAll('_', '.')
	} else if (/Linux/i.test(raw)) {
		os = 'Linux'
	}

	if (deviceType !== 'bot') {
		if (/iPad|Tablet|PlayBook/i.test(raw) || (/Android/i.test(raw) && !/Mobile/i.test(raw))) {
			deviceType = 'tablet'
		} else if (/Mobi|iPhone|iPod|Android/i.test(raw)) {
			deviceType = 'mobile'
		}
	}

	return {
		browser,
		browserVersion,
		os,
		osVersion,
		deviceType,
		isBot,
		botType,
	}
}
