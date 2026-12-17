import { existsSync } from 'node:fs'
import path from 'node:path'

import IP2RegionPkg from 'ip2region'

let searcher = null
let initAttempted = false

const ONLINE_CACHE = new Map()
const MAX_ONLINE_CACHE = 1000
const ONLINE_TTL_MS = 12 * 60 * 60 * 1000
const ONLINE_FAIL_TTL_MS = 5 * 60 * 1000

function resolve_db_path() {
	const candidates = [
		path.resolve(process.cwd(), 'node_modules/ip2region/data/ip2region.db'),
		path.resolve(process.cwd(), '../node_modules/ip2region/data/ip2region.db'),
		path.resolve(process.cwd(), '../../node_modules/ip2region/data/ip2region.db'),
	]
	for (const p of candidates) {
		if (existsSync(p)) return p
	}
	return ''
}

function get_searcher() {
	if (searcher) return searcher
	if (initAttempted) return null
	initAttempted = true
	try {
		const IP2Region = IP2RegionPkg?.default || IP2RegionPkg?.IP2Region || IP2RegionPkg
		if (typeof IP2Region !== 'function') return null
		const ipv4db = resolve_db_path()
		searcher = ipv4db ? new IP2Region({ ipv4db, disableIpv6: true }) : new IP2Region({ disableIpv6: true })
		return searcher
	} catch (err) {
		console.warn('[Pulse IP Geo] 离线 ip2region 初始化降级:', err?.message || err)
		return null
	}
}

function format_region_parts(partsList = []) {
	const out = []
	for (const raw of partsList) {
		const val = String(raw || '').trim()
		if (!val || val === '0') continue
		if (out[out.length - 1] === val) continue
		out.push(val)
	}
	return out.join(' ')
}

/**
 * 使用离线 ip2region 库解析公网 IPv4 归属地（安全降级：异常返回空串）
 */
export function lookup_ip_region_offline(ip = '') {
	if (!ip || typeof ip !== 'string') return ''
	const instance = get_searcher()
	if (!instance) return ''
	try {
		const res = instance.search(ip)
		if (!res || typeof res !== 'object') return ''
		return format_region_parts([res.country, res.province, res.city, res.isp])
	} catch {
		return ''
	}
}

function set_online_cache(ip, val, ttlMs) {
	if (ONLINE_CACHE.size >= MAX_ONLINE_CACHE) {
		const firstKey = ONLINE_CACHE.keys().next().value
		if (firstKey) ONLINE_CACHE.delete(firstKey)
	}
	ONLINE_CACHE.set(ip, { val, exp: Date.now() + ttlMs })
}

/**
 * 内存缓存的在线中文 IP 归属地兜底（仅当离线库不可用且平台未传地理头时调用，1200ms 严格超时）
 */
export async function lookup_ip_region_online_async(ip = '') {
	if (!ip || typeof ip !== 'string') return ''
	const cached = ONLINE_CACHE.get(ip)
	if (cached && cached.exp > Date.now()) return cached.val

	let resolved = ''
	try {
		const res = await fetch(`https://whois.pconline.com.cn/ipJson.jsp?ip=${encodeURIComponent(ip)}&json=true`, {
			signal: AbortSignal.timeout(1200),
		})
		if (res.ok) {
			const buf = await res.arrayBuffer()
			const data = JSON.parse(new TextDecoder('gbk').decode(buf).trim())
			if (data && data.pro) {
				const ispMatch = String(data.addr || '').trim().split(/\s+/).pop() || ''
				const isp = ispMatch && !ispMatch.includes(data.city || data.pro) ? ispMatch : ''
				resolved = format_region_parts(['中国', data.pro, data.city, isp])
			}
		}
	} catch {}

	if (!resolved) {
		try {
			const res = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?lang=zh-CN&fields=status,country,regionName,city,isp`, {
				signal: AbortSignal.timeout(1200),
			})
			if (res.ok) {
				const data = await res.json()
				if (data?.status === 'success') {
					resolved = format_region_parts([data.country, data.regionName, data.city])
				}
			}
		} catch {}
	}

	set_online_cache(ip, resolved, resolved ? ONLINE_TTL_MS : ONLINE_FAIL_TTL_MS)
	return resolved
}
