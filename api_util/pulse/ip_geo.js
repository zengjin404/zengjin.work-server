import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

let searcher = null
let initFailed = false

function get_searcher() {
	if (searcher) return searcher
	if (initFailed) return null
	try {
		const mod = require('ip2region')
		const IP2Region = mod?.default || mod?.IP2Region || mod
		if (typeof IP2Region !== 'function') {
			initFailed = true
			return null
		}
		searcher = new IP2Region()
		return searcher
	} catch {
		initFailed = true
		return null
	}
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
		const parts = []
		for (const raw of [res.country, res.province, res.city, res.isp]) {
			const val = String(raw || '').trim()
			if (!val || val === '0') continue
			if (parts[parts.length - 1] === val) continue
			parts.push(val)
		}
		return parts.join(' ')
	} catch {
		return ''
	}
}
