/**
 * 用户问题系统 —— 入参白名单、状态机与文本/URL 清洗
 *
 * 原则：
 *   1. 状态、处理人、匿名凭证等受保护字段一律不接受前端直接写入；
 *   2. 所有文本去控制字符并按字段限长；
 *   3. page_url 只保留可信站点的 http/https 地址，剥离敏感查询参数与 hash。
 */

export class IssuePayloadError extends Error {
	constructor(message) {
		super(message)
		this.name = 'IssuePayloadError'
	}
}

export const ISSUE_TYPES = ['suggestion', 'bug', 'consult', 'other']
export const ISSUE_STATUSES = ['pending', 'processing', 'waiting_user', 'replied', 'resolved', 'closed', 'rejected']
export const ISSUE_PRIORITIES = ['low', 'normal', 'high', 'urgent']
export const ISSUE_CONTACT_TYPES = ['none', 'email', 'phone']
export const ISSUE_SENDER_TYPES = ['user', 'admin']
export const ISSUE_ATTACHMENT_STATUSES = ['pending', 'attached', 'expired']

/** 合法状态迁移；服务端是唯一裁决方 */
export const ISSUE_STATUS_TRANSITIONS = {
	pending: ['processing', 'waiting_user', 'replied', 'resolved', 'closed', 'rejected'],
	processing: ['waiting_user', 'replied', 'resolved', 'closed', 'rejected'],
	waiting_user: ['processing', 'replied', 'resolved', 'closed', 'rejected'],
	replied: ['processing', 'waiting_user', 'resolved', 'closed', 'rejected'],
	resolved: ['processing', 'closed'],
	closed: ['processing'],
	rejected: ['processing'],
}

export const ISSUE_TITLE_MAX = 120
export const ISSUE_CONTENT_MAX = 5000
export const ISSUE_MESSAGE_MAX = 3000
export const ISSUE_NOTE_MAX = 3000
export const ISSUE_PAGE_URL_MAX = 1000
export const ISSUE_CONTACT_MAX = 120
export const ISSUE_MAX_ATTACHMENTS = 3
export const ISSUE_MAX_IMAGE_BYTES = 2 * 1024 * 1024
export const ISSUE_MAX_IMAGE_EDGE = 6000
export const ISSUE_UPLOAD_TTL_SECONDS = 15 * 60

const ID_RE = /^[a-zA-Z0-9_-]{1,24}$/
const GUEST_TOKEN_RE = /^[a-f0-9]{64}$/
const SENSITIVE_QUERY_KEYS = new Set([
	'token',
	'access_token',
	'refresh_token',
	'code',
	'key',
	'password',
	'secret',
	'session',
	'authorization',
	'issue_token',
	'guest_token',
])

/** 去控制字符、trim、限长 */
export function sanitize_text(value, max = 255, field = '文本') {
	if (value == null) return ''
	const text = String(value)
		// eslint-disable-next-line no-control-regex
		.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
		.trim()
	if (text.length > max) throw new IssuePayloadError(`${field}不能超过 ${max} 个字符`)
	return text
}

export function sanitize_enum(value, allowed, field = '取值', fallback = '') {
	const text = sanitize_text(value, 32, field).toLowerCase()
	if (!text) return fallback
	if (!allowed.includes(text)) throw new IssuePayloadError(`${field}不支持`)
	return text
}

export function sanitize_id(value, field = 'id') {
	const id = sanitize_text(value, 24, field)
	if (!id) throw new IssuePayloadError(`缺少${field}`)
	if (!ID_RE.test(id)) throw new IssuePayloadError(`${field}格式不正确`)
	return id
}

export function sanitize_id_list(value, { max = ISSUE_MAX_ATTACHMENTS, field = 'id' } = {}) {
	const list = Array.isArray(value) ? value : value == null ? [] : [value]
	const ids = [...new Set(list.map(item => sanitize_id(item, field)).filter(Boolean))]
	if (ids.length > max) throw new IssuePayloadError(`最多允许 ${max} 个${field}`)
	return ids
}

export function sanitize_guest_token(value) {
	if (value == null || value === '') return ''
	const token = String(value).trim()
	if (!GUEST_TOKEN_RE.test(token)) throw new IssuePayloadError('匿名查询凭证格式不正确')
	return token
}

export function sanitize_contact(type, value) {
	const contactType = sanitize_enum(type, ISSUE_CONTACT_TYPES, '联系方式类型', 'none')
	const contactValue = sanitize_text(value, ISSUE_CONTACT_MAX, '联系方式')
	if (contactType === 'none') return { contactType, contactValue: '' }
	if (!contactValue) throw new IssuePayloadError('请填写联系方式')
	if (contactType === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue)) {
		throw new IssuePayloadError('邮箱格式不正确')
	}
	if (contactType === 'phone' && !/^1[3-9]\d{9}$/.test(contactValue)) {
		throw new IssuePayloadError('手机号格式不正确')
	}
	return { contactType, contactValue }
}

/**
 * 页面 URL 清洗：
 * - 只接受 http/https；
 * - 仅保留可信站点域名（可用 ISSUE_TRUSTED_HOSTS 扩展，逗号分隔）；
 * - 剥离敏感 query 参数与 hash。
 */
export function sanitize_page_url(value) {
	const raw = String(value || '').trim()
	if (!raw) return ''
	let url
	try {
		url = new URL(raw)
	} catch {
		return ''
	}
	if (!['http:', 'https:'].includes(url.protocol)) return ''
	const trusted = (process.env.ISSUE_TRUSTED_HOSTS || 'zengjin.work,www.zengjin.work,localhost,127.0.0.1')
		.split(',')
		.map(item => item.trim().toLowerCase())
		.filter(Boolean)
	if (!trusted.includes(url.hostname.toLowerCase())) return ''
	for (const key of [...url.searchParams.keys()]) {
		if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase()) || /token|secret|password|session|authorization/i.test(key)) {
			url.searchParams.delete(key)
		}
	}
	url.hash = ''
	const text = url.toString()
	return text.length > ISSUE_PAGE_URL_MAX ? text.slice(0, ISSUE_PAGE_URL_MAX) : text
}

/** 只保留必要客户端信息，不采集完整指纹 */
export function sanitize_client_meta(value) {
	if (!value || typeof value !== 'object') return {}
	const allowed = ['browser', 'os', 'device', 'appVersion']
	const out = {}
	for (const key of allowed) {
		const text = sanitize_text(value[key], key === 'appVersion' ? 60 : 80, `client_meta.${key}`)
		if (text) out[key] = text
	}
	return out
}

/** 状态机校验 */
export function assert_status_transition(from, to) {
	const next = sanitize_enum(to, ISSUE_STATUSES, '问题状态')
	if (!ISSUE_STATUSES.includes(from)) throw new IssuePayloadError('当前问题状态不合法')
	if (from === next) return next
	const allowed = ISSUE_STATUS_TRANSITIONS[from] || []
	if (!allowed.includes(next)) throw new IssuePayloadError(`不允许从 ${from} 变更为 ${next}`)
	return next
}

export function sanitize_issue_create_payload(body = {}) {
	const type = sanitize_enum(body.type, ISSUE_TYPES, '问题类型', 'other')
	const title = sanitize_text(body.title, ISSUE_TITLE_MAX, '标题')
	const content = sanitize_text(body.content, ISSUE_CONTENT_MAX, '问题内容')
	if (!content) throw new IssuePayloadError('请填写问题内容')
	const { contactType, contactValue } = sanitize_contact(body.contactType ?? body.contact_type, body.contactValue ?? body.contact_value)
	const appCode = sanitize_text(body.appCode ?? body.app_code, 40, '来源应用') || 'unknown'
	const pageUrl = sanitize_page_url(body.pageUrl ?? body.page_url)
	const clientMeta = sanitize_client_meta(body.clientMeta ?? body.client_meta)
	const attachmentIds = sanitize_id_list(body.attachmentIds ?? body.attachment_ids, { field: '附件 id' })
	return { type, title, content, contactType, contactValue, appCode, pageUrl, clientMeta, attachmentIds }
}

export function sanitize_issue_message_payload(body = {}) {
	const issueId = sanitize_id(body.issueId ?? body.issue_id ?? body.id, '问题 id')
	const content = sanitize_text(body.content, ISSUE_MESSAGE_MAX, '补充内容')
	if (!content) throw new IssuePayloadError('请填写补充内容')
	return { issueId, content }
}

export function sanitize_issue_query(query = {}) {
	const page = Math.max(1, Math.min(100000, Number(query.page ?? query.current) || 1))
	const size = Math.max(1, Math.min(100, Number(query.size ?? query.pageSize) || 20))
	const status = sanitize_enum(query.status, ISSUE_STATUSES, '问题状态')
	const type = sanitize_enum(query.type, ISSUE_TYPES, '问题类型')
	const appCode = sanitize_text(query.appCode ?? query.app_code, 40, '来源应用')
	const priority = sanitize_enum(query.priority, ISSUE_PRIORITIES, '优先级')
	const identity = sanitize_enum(query.identity, ['anonymous', 'user'], '提交人类型')
	const keyword = sanitize_text(query.keyword, 50, '关键词')
	return { page, size, offset: (page - 1) * size, status, type, appCode, priority, identity, keyword }
}
