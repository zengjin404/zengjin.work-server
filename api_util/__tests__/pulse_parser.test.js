import jwt from 'jsonwebtoken'
import { describe, expect, it } from 'vitest'

import { verifyAccessToken } from '../jwt.js'
import {
	compute_ip_prefix,
	expand_ipv6,
	extract_client_ip,
	normalize_ip,
	normalize_region_bucket,
	parse_user_agent,
	resolve_ip_region,
} from '../pulse/parser.js'
import { sanitize_path_and_query, sanitize_referrer, validate_webhook_url } from '../pulse/validation.js'

describe('pulse/parser — 真实 IP、IPv6 网段、代理可信与 UA 解析', () => {
	it('edgeone 可信代理模式下仅信任 eo-connecting-ip，忽略伪造 x-vercel-forwarded-for / x-forwarded-for', () => {
		const req = {
			headers: {
				'eo-connecting-ip': '223.5.5.5',
				'x-vercel-forwarded-for': '6.6.6.6',
				'cf-connecting-ip': '9.9.9.9',
				'x-forwarded-for': '1.1.1.1, 8.8.8.8',
			},
			socket: { remoteAddress: '127.0.0.1' },
		}
		const res = extract_client_ip(req, 'edgeone')
		expect(res.ip).toBe('223.5.5.5')
		expect(res.ipPrefix).toBe('223.5.5.0/24')
		expect(res.ipSource).toBe('eo-connecting-ip')
	})

	it('vercel 可信代理模式下仅信任 x-vercel-forwarded-for / x-real-ip，忽略伪造 eo-connecting-ip', () => {
		const req = {
			headers: {
				'eo-connecting-ip': '9.9.9.9',
				'x-vercel-forwarded-for': '114.114.114.114',
				'x-forwarded-for': '1.1.1.1',
			},
			socket: { remoteAddress: '127.0.0.1' },
		}
		const res = extract_client_ip(req, 'vercel')
		expect(res.ip).toBe('114.114.114.114')
		expect(res.ipSource).toBe('x-vercel-forwarded-for')
	})

	it('无环境可信代理(none)时拒绝伪造代理头，仅回落 socket', () => {
		const req = {
			headers: {
				'eo-connecting-ip': '223.5.5.5',
				'x-forwarded-for': '1.1.1.1',
			},
			socket: { remoteAddress: '10.0.0.2' },
		}
		const res = extract_client_ip(req, 'none')
		expect(res.ip).toBe('10.0.0.2')
		expect(res.ipSource).toBe('socket')
	})

	it('完整 IPv6 展开与 /48 网段计算（含 ::1、2001:db8::1、多段零、IPv4-mapped、非法值）', () => {
		expect(expand_ipv6('::1')).toBe('0:0:0:0:0:0:0:1')
		expect(compute_ip_prefix('::1')).toBe('0:0:0::/48')
		expect(compute_ip_prefix('2001:db8::1')).toBe('2001:db8:0::/48')
		expect(compute_ip_prefix('2409:8a00:1234:5678::1')).toBe('2409:8a00:1234::/48')
		expect(compute_ip_prefix('2001:0:0:1::1')).toBe('2001:0:0::/48')
		expect(normalize_ip('::ffff:192.168.1.10')).toBe('192.168.1.10')
		expect(compute_ip_prefix('::ffff:192.168.1.10')).toBe('192.168.1.0/24')
		expect(compute_ip_prefix('not-an-ip')).toBe('')
	})

	it('可信地理头严格按平台隔离，异常地理头安全降级且不抛 URIError', () => {
		expect(resolve_ip_region('127.0.0.1')).toBe('本地回环')
		expect(resolve_ip_region('192.168.1.20')).toBe('局域网')
		expect(resolve_ip_region('::ffff:192.168.1.20')).toBe('局域网')
		expect(resolve_ip_region('8.8.8.8', { 'eo-ip-country': 'CN', 'eo-ip-city': '100%ZZ' }, 'edgeone')).toBe('CN 100%ZZ')

		// EdgeOne 模式：只接受 eo-ip-*，忽略伪造 x-vercel-ip-* 与 cf-ipcountry（用 RFC 5737 保留段测离线兜底）
		expect(
			resolve_ip_region(
				'198.51.100.1',
				{
					'x-vercel-ip-country': 'US',
					'x-vercel-ip-city': 'LA',
					'cf-ipcountry': 'JP',
				},
				'edgeone',
			),
		).toBe('内网IP')

		// Vercel 模式：只接受 x-vercel-ip-*，伪造 eo-ip-* 不能覆盖
		expect(
			resolve_ip_region(
				'8.8.8.8',
				{
					'eo-ip-country': 'KP',
					'x-vercel-ip-country': 'US',
					'x-vercel-ip-country-region': 'CA',
					'x-vercel-ip-city': 'San%20Jose',
				},
				'vercel',
			),
		).toBe('US CA San Jose')
		expect(resolve_ip_region('198.51.100.1', { 'eo-ip-country': 'CN' }, 'vercel')).toBe('内网IP')

		// none 模式：忽略所有代理地理头
		expect(
			resolve_ip_region(
				'198.51.100.1',
				{
					'eo-ip-country': 'CN',
					'x-vercel-ip-country': 'US',
					'cf-ipcountry': 'JP',
				},
				'none',
			),
		).toBe('内网IP')

		// 无平台地理头时通过离线 ip2region 解析真实公网 IP 中文归属地
		expect(resolve_ip_region('112.234.152.69', {}, 'edgeone')).toContain('中国')
		expect(resolve_ip_region('223.5.5.5', {}, 'edgeone')).toContain('中国')
	})

	it('UA 解析准确区分常规浏览器、搜索引擎爬虫与自动化工具', () => {
		const chrome = parse_user_agent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36')
		expect(chrome.browser).toBe('Chrome')
		expect(chrome.os).toBe('Windows')
		expect(chrome.isBot).toBe(false)

		const spider = parse_user_agent('Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)')
		expect(spider.isBot).toBe(true)
		expect(spider.botType).toBe('search_engine')

		const curl = parse_user_agent('curl/8.5.0')
		expect(curl.isBot).toBe(true)
		expect(curl.botType).toBe('automation')
	})

	it('URL 与 Referrer 敏感参数剥离', () => {
		const { path, subApp, query } = sanitize_path_and_query('//cards//recognize/', 'card=123&token=secret123&access_token=abc')
		expect(path).toBe('/cards/recognize/')
		expect(subApp).toBe('cards')
		expect(query).toBe('card=123')

		const ref = sanitize_referrer('https://example.com/auth?code=123&from=home#hash')
		expect(ref.refDomain).toBe('example.com')
		expect(ref.referrer).toBe('https://example.com/auth?from=home')
	})

	it('JWT 验证显式锁定 HS256 算法', () => {
		const hs512Token = jwt.sign({ userId: 'u1', username: 'test' }, process.env.JWT_SECRET, { algorithm: 'HS512', expiresIn: '15m' })
		expect(() => verifyAccessToken(hs512Token)).toThrow(/Token无效|invalid algorithm/i)
	})

	it('地域归一剥离运营商并统一 CN 前缀，Webhook URL 严格拦截内网 SSRF 地址', () => {
		expect(normalize_region_bucket('中国 广东 深圳 电信')).toBe('中国 广东 深圳')
		expect(normalize_region_bucket('CN 广东 深圳 联通')).toBe('中国 广东 深圳')
		expect(normalize_region_bucket('中国 北京 北京 移动')).toBe('中国 北京')
		expect(normalize_region_bucket('局域网')).toBe('局域网')
		expect(normalize_region_bucket('')).toBe('未知')

		expect(validate_webhook_url('')).toBe('')
		expect(validate_webhook_url('https://hooks.example.com/pulse')).toBe('https://hooks.example.com/pulse')
		expect(() => validate_webhook_url('http://127.0.0.1:8080/hook')).toThrow(/内网或本地/)
		expect(() => validate_webhook_url('http://192.168.1.1/hook')).toThrow(/内网或本地/)
		expect(() => validate_webhook_url('http://169.254.169.254/latest/meta-data')).toThrow(/内网或本地/)
		expect(() => validate_webhook_url('file:///etc/passwd')).toThrow(/http\/https/)
	})
})
