import crypto from 'node:crypto'

import provider from '#api_util/_storage_provider.js'

export const FC_BUCKET = 'cdn'
export const FC_BUCKET_NAME = 'zengjin-cdn'
export const FC_CDN_ORIGIN = 'https://cdn.zengjin.work'
export const FC_ROOT_PREFIX = 'apps/fc/'

export const ALLOWED_PLATFORMS = new Set(['nes'])

export const UPLOAD_RULES = {
	rom: {
		exts: ['.nes'],
		maxSize: 8 * 1024 * 1024, // 8 MB
		buildDir: platformCode => `apps/fc/rom/${platformCode}/`,
	},
	cover: {
		exts: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
		maxSize: 5 * 1024 * 1024, // 5 MB
		buildDir: () => 'apps/fc/cover/',
	},
	screenshot: {
		exts: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
		maxSize: 5 * 1024 * 1024, // 5 MB
		buildDir: () => 'apps/fc/screenshot/',
	},
}

const PROTECTED_PREFIXES = ['apps/fc/cores/', 'apps/fc/shaders/']

/**
 * 提取小写扩展名（含点号，如 `.nes`）
 */
export function extract_ext(originalName = '') {
	const name = String(originalName || '').trim()
	const idx = name.lastIndexOf('.')
	if (idx <= 0 || idx === name.length - 1) return ''
	return name.slice(idx).toLowerCase()
}

/**
 * 清洗原始文件名为安全 ASCII 基础名（不含扩展名）
 */
export function sanitize_safe_name(originalName = '') {
	const name = String(originalName || '').trim()
	const idx = name.lastIndexOf('.')
	const baseName = idx > 0 ? name.slice(0, idx) : name
	const cleaned = baseName
		.replace(/[^a-zA-Z0-9_-]+/g, '_')
		.replace(/^_+|_+$/g, '')
		.slice(0, 48)
	return cleaned || 'asset'
}

/**
 * 服务端生成 FC 安全唯一存储 Key
 */
export function build_fc_storage_key({ assetType, platformCode = 'nes', originalName = '' } = {}) {
	const type = String(assetType || '').trim().toLowerCase()
	const rule = UPLOAD_RULES[type]
	if (!rule) {
		throw new Error(`不支持的资源类型: ${assetType || '空'}`)
	}

	const platform = String(platformCode || 'nes').trim().toLowerCase()
	if (!ALLOWED_PLATFORMS.has(platform)) {
		throw new Error(`不支持的游戏平台: ${platformCode}`)
	}

	const ext = extract_ext(originalName)
	if (!ext || !rule.exts.includes(ext)) {
		throw new Error(`不支持的文件扩展名: ${ext || '无'}（允许: ${rule.exts.join(', ')}）`)
	}

	const ts = Date.now()
	const rand = crypto.randomBytes(4).toString('hex')
	const safeName = sanitize_safe_name(originalName)
	return `${rule.buildDir(platform)}${ts}_${rand}_${safeName}${ext}`
}

/**
 * 校验 Key 是否属于 FC 托管目录范围，防止路径穿越与越权操作
 */
export function assert_fc_managed_key(key, { allowProtected = false } = {}) {
	const raw = String(key || '').trim()
	if (!raw || raw.includes('\\') || raw.includes('..') || raw.startsWith('/')) {
		throw new Error('非法存储 Key')
	}
	if (!raw.startsWith(FC_ROOT_PREFIX)) {
		throw new Error(`存储 Key 必须位于 ${FC_ROOT_PREFIX} 目录下`)
	}
	if (!allowProtected && PROTECTED_PREFIXES.some(prefix => raw.startsWith(prefix))) {
		throw new Error('禁止直接操作受保护的核心或着色器目录')
	}
	return raw
}

/**
 * 签发 FC 单 Key 受限上传凭证
 */
export function issue_fc_upload_token({ assetType, platformCode = 'nes', originalName = '', fileSize = 0 } = {}) {
	const type = String(assetType || '').trim().toLowerCase()
	const rule = UPLOAD_RULES[type]
	if (!rule) {
		throw new Error(`不支持的资源类型: ${assetType || '空'}`)
	}

	const size = Number(fileSize)
	if (!Number.isFinite(size) || size <= 0) {
		throw new Error('fileSize 必须为正整数')
	}
	if (size > rule.maxSize) {
		throw new Error(`文件大小超出限制（最大 ${Math.round(rule.maxSize / 1024 / 1024)} MB）`)
	}

	const key = build_fc_storage_key({ assetType: type, platformCode, originalName })
	const bucketName = provider.getBucketName(FC_BUCKET) || FC_BUCKET_NAME
	const expires = 600

	const tokenInfo = provider.getUploadToken(FC_BUCKET, {
		scope: `${bucketName}:${key}`,
		insertOnly: 1,
		expires,
		fsizeLimit: rule.maxSize,
		returnBody: '{"key":"$(key)","hash":"$(etag)","fsize":$(fsize),"bucket":"$(bucket)","mimeType":"$(mimeType)"}',
	})

	const origin = String(tokenInfo.domain || FC_CDN_ORIGIN).replace(/\/$/, '')
	return {
		token: tokenInfo.token,
		key,
		url: `${origin}/${key}`,
		bucket: tokenInfo.bucket || bucketName,
		domain: origin,
		expires,
		maxSize: rule.maxSize,
	}
}

/**
 * 查询 FC 托管对象元信息（不存在返回 null）
 */
export async function stat_fc_object_async(key) {
	const safeKey = assert_fc_managed_key(key, { allowProtected: true })
	return await provider.statFile(FC_BUCKET, safeKey)
}

/**
 * 安全删除 FC 托管对象（禁止越权与受保护目录）
 */
export async function delete_fc_object_async(key) {
	const safeKey = assert_fc_managed_key(key, { allowProtected: false })
	return await provider.deleteFile(FC_BUCKET, safeKey)
}

/**
 * 列举 FC 托管目录下的对象（单页）
 */
export async function list_fc_objects_async(prefix = FC_ROOT_PREFIX, limit = 200, marker = '') {
	const safePrefix = String(prefix || FC_ROOT_PREFIX).trim()
	if (!safePrefix.startsWith(FC_ROOT_PREFIX) || safePrefix.includes('..') || safePrefix.includes('\\')) {
		throw new Error(`列举前缀必须位于 ${FC_ROOT_PREFIX} 下`)
	}
	return await provider.listFiles(FC_BUCKET, { prefix: safePrefix, delimiter: '', limit, marker })
}

/**
 * 分页循环列举 FC 托管目录下的全部对象（避免单页 500 条截断导致巡检误判）
 */
export async function list_all_fc_objects_async(prefix = FC_ROOT_PREFIX, { pageSize = 500, maxItems = 5000 } = {}) {
	const items = []
	let marker = ''
	let truncated = false
	for (let round = 0; round < 30; round++) {
		const res = await list_fc_objects_async(prefix, pageSize, marker)
		const batch = Array.isArray(res?.items) ? res.items : []
		items.push(...batch)
		marker = res?.marker || ''
		if (!marker || !batch.length) break
		if (items.length >= maxItems) {
			truncated = true
			break
		}
	}
	return { items: items.slice(0, maxItems), truncated }
}
