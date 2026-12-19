import dayjs from 'dayjs'

import db from '#api_util/db.js'

export const NOW_SQL = "(NOW() AT TIME ZONE 'Asia/Shanghai')"

export class FcError extends Error {
	constructor(message, { status = 200, code = -1 } = {}) {
		super(message)
		this.name = 'FcError'
		this.status = status
		this.code = code
	}
}

/**
 * 在数据库事务中执行回调，异常时自动 ROLLBACK 并释放连接
 */
export async function with_tx_async(fn) {
	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const result = await fn(client)
		await client.query('COMMIT')
		return result
	} catch (error) {
		try {
			await client.query('ROLLBACK')
		} catch {
			// ignore rollback error
		}
		throw error
	} finally {
		client.release()
	}
}

/**
 * 分页参数校验
 */
export function parse_page(query = {}, { defaultSize = 24, maxSize = 100 } = {}) {
	const rawPage = query.page !== undefined ? Number(query.page) : 1
	const rawSize = query.pageSize !== undefined ? Number(query.pageSize) : defaultSize

	if (!Number.isInteger(rawPage) || rawPage < 1 || rawPage > 10000) {
		throw new FcError('非法分页参数 page')
	}
	if (!Number.isInteger(rawSize) || rawSize < 1 || rawSize > maxSize) {
		throw new FcError(`非法分页参数 pageSize（允许 1~${maxSize}）`)
	}

	return {
		page: rawPage,
		pageSize: rawSize,
		offset: (rawPage - 1) * rawSize,
	}
}

export function sanitize_id(val, label = 'id') {
	const s = String(val ?? '').trim()
	if (!s || s.length > 20 || !/^[a-zA-Z0-9_-]+$/.test(s)) {
		throw new FcError(`${label} 参数无效`)
	}
	return s
}

export function sanitize_text(val, maxLen = 100, { required = false, label = '字段' } = {}) {
	const s = String(val ?? '').trim()
	if (required && !s) {
		throw new FcError(`${label} 不能为空`)
	}
	if (s.length > maxLen) {
		throw new FcError(`${label} 长度不能超过 ${maxLen} 个字符`)
	}
	return s
}

export function sanitize_slug(val, fallback = '') {
	const raw = String(val ?? '')
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9_-]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 64)
	if (raw) return raw
	if (fallback) return fallback
	throw new FcError('slug 参数无效，仅支持小写字母、数字、中划线和下划线')
}

export function sanitize_int(val, { defaultVal = 0, min = -100000, max = 100000, label = '数值' } = {}) {
	if (val === undefined || val === null || val === '') return defaultVal
	const n = Number(val)
	if (!Number.isInteger(n) || n < min || n > max) {
		throw new FcError(`${label} 必须为 ${min}~${max} 的整数`)
	}
	return n
}

export function sanitize_aliases(arr) {
	if (arr === undefined || arr === null) return []
	if (!Array.isArray(arr)) throw new FcError('aliases 必须为数组')
	const seen = new Set()
	const out = []
	for (const item of arr) {
		const s = String(item ?? '').trim()
		if (!s || s.length > 100 || seen.has(s)) continue
		seen.add(s)
		out.push(s)
		if (out.length >= 20) break
	}
	return out
}

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function has_forbidden_key(obj, depth = 0) {
	if (depth > 8) return true
	if (!obj || typeof obj !== 'object') return false
	if (Array.isArray(obj)) return obj.some(item => has_forbidden_key(item, depth + 1))
	for (const key of Object.keys(obj)) {
		if (FORBIDDEN_KEYS.has(key) || has_forbidden_key(obj[key], depth + 1)) return true
	}
	return false
}

export function sanitize_json_obj(val, { allowNull = true, label = 'JSON 配置' } = {}) {
	if (val === undefined || val === null || val === '') {
		return allowNull ? null : {}
	}
	let parsed = val
	if (typeof val === 'string') {
		try {
			parsed = JSON.parse(val)
		} catch {
			throw new FcError(`${label} 不是合法 JSON`)
		}
	}
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
		throw new FcError(`${label} 必须为 JSON 对象`)
	}
	if (has_forbidden_key(parsed)) {
		throw new FcError(`${label} 包含非法键或嵌套过深`)
	}
	const jsonStr = JSON.stringify(parsed)
	if (jsonStr.length > 64 * 1024) {
		throw new FcError(`${label} 体积不能超过 64KB`)
	}
	return parsed
}

/**
 * 格式化数据库行中的 Date 字段为 YYYY-MM-DD HH:mm:ss，保留原始字符串 ID 与 SHA-256
 */
export function format_row(row) {
	if (!row || typeof row !== 'object') return row
	const out = { ...row }
	for (const [key, val] of Object.entries(out)) {
		if (val instanceof Date) {
			out[key] = dayjs(val).format('YYYY-MM-DD HH:mm:ss')
		}
	}
	return out
}

export function format_rows(rows = []) {
	return (rows || []).map(format_row)
}
