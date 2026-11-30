import { requireAdmin, requireAuth, verifyAuth } from '#api_util/auth_middleware.js'
import base from '#api_util/base.js'
import {
	ISSUE_PRIORITIES,
	ISSUE_STATUSES,
	IssuePayloadError,
	sanitize_enum,
	sanitize_guest_token,
	sanitize_id,
	sanitize_issue_create_payload,
	sanitize_issue_message_payload,
	sanitize_issue_query,
	sanitize_text,
} from '#api_util/issue_schema.js'
import {
	add_admin_message_async,
	add_user_message_async,
	cleanup_expired_uploads_async,
	complete_upload_session_async,
	create_issue_async,
	create_upload_session_async,
	get_attachment_url_async,
	get_issue_detail_async,
	hash_ip,
	list_admin_issue_async,
	list_guest_issue_async,
	list_my_issue_async,
	new_guest_token,
	read_attachment_for_proxy_async,
	update_issue_priority_async,
	update_issue_status_async,
} from '#api_util/issue_store.js'
import { hit_rate_limit_async } from '#api_util/notification_store.js'

/**
 * 用户问题 API
 *
 * 用户端：提交、上传会话、上传完成、我的问题、详情、补充、附件地址。
 * 管理端：列表、详情、状态、优先级、公开回复、内部备注、附件地址。
 * 管理端全部 requireAdmin；用户端使用 verifyAuth（登录可选）+ 匿名凭证。
 */

const routes = {}

function read_guest_token(req, body = {}) {
	const header = req?.headers?.['x-issue-token'] || req?.headers?.['X-Issue-Token']
	return sanitize_guest_token(header || body.guestToken || body.guest_token || '')
}

async function optional_user(req) {
	return verifyAuth(req)
}

function require_guest_or_user(user, token) {
	if (user?.userId) return
	if (!token) throw new IssuePayloadError('缺少匿名查询凭证')
}

async function verify_altcha(payload) {
	if (!payload) throw new IssuePayloadError('请完成人机验证')
	const hmacKey = process.env.CRYPTO_SECRET
	if (!hmacKey) throw new IssuePayloadError('服务器安全配置错误')
	const { verifySolution } = await import('altcha-lib/v1')
	const valid = await verifySolution(payload, hmacKey).catch(() => false)
	if (!valid) throw new IssuePayloadError('人机验证失败，请重试')
}

async function enforce_create_rate_limit(req, user) {
	const key = user?.userId ? `user:${user.userId}` : `ip:${hash_ip(req)}`
	const max = user?.userId ? 5 : 3
	if (!(await hit_rate_limit_async('issue-create-10m', key, max, 10 * 60 * 1000))) throw new IssuePayloadError('提交过于频繁，请稍后再试')
	if (!user?.userId && !(await hit_rate_limit_async('issue-create-day', key, 10, 24 * 60 * 60 * 1000))) {
		throw new IssuePayloadError('今日提交次数过多，请明天再试')
	}
}

// POST /api/issue/create
routes['post:issue:create'] = async ({ req, body }) => {
	await cleanup_expired_uploads_async().catch(() => {})
	const user = await optional_user(req)
	await enforce_create_rate_limit(req, user)
	const payload = sanitize_issue_create_payload(body)
	if (!user?.userId) await verify_altcha(body.altchaPayload ?? body.altcha_payload)
	const guestToken = read_guest_token(req, body)
	const result = await create_issue_async({ user, guestToken, payload })
	return base.respSuccess({ msg: '问题已提交', data: result })
}

// POST /api/issue/upload-session
routes['post:issue:upload-session'] = async ({ req, body }) => {
	const user = await optional_user(req)
	const guestToken = read_guest_token(req, body)
	const key = user?.userId ? `user:${user.userId}` : `ip:${hash_ip(req)}`
	if (!(await hit_rate_limit_async('issue-upload-10m', key, user?.userId ? 20 : 10, 10 * 60 * 1000))) {
		throw new IssuePayloadError('上传过于频繁，请稍后再试')
	}
	const result = await create_upload_session_async({ user, guestToken, req })
	return base.respSuccess({ msg: '上传会话已创建', data: result })
}

// POST /api/issue/upload-complete
routes['post:issue:upload-complete'] = async ({ req, body }) => {
	const user = await optional_user(req)
	const guestToken = read_guest_token(req, body)
	const result = await complete_upload_session_async({
		sessionId: sanitize_id(body.sessionId ?? body.session_id, '上传会话 id'),
		user,
		guestToken,
		originalName: body.originalName ?? body.original_name,
	})
	return base.respSuccess({ msg: '附件校验通过', data: result })
}

// GET /api/issue/mine
routes['get:issue:mine'] = requireAuth(async ({ req, resp, query }) => {
	const queryInfo = sanitize_issue_query(query)
	const result = await list_my_issue_async(req.user.userId, queryInfo)
	return base.respSuccess({ msg: '查询成功', data: result.items, total: result.total, page: result.page, pageSize: result.size })
})

// GET /api/issue/guest-list — 匿名凭证可查询同一凭证下的全部问题
routes['get:issue:guest-list'] = async ({ req, query }) => {
	const guestToken = read_guest_token(req, query)
	require_guest_or_user(null, guestToken)
	const key = `ip:${hash_ip(req)}`
	if (!(await hit_rate_limit_async('issue-guest-list-10m', key, 30, 10 * 60 * 1000))) {
		throw new IssuePayloadError('查询过于频繁，请稍后再试')
	}
	const queryInfo = sanitize_issue_query(query)
	const result = await list_guest_issue_async(guestToken, queryInfo)
	return base.respSuccess({ msg: '查询成功', data: result.items, total: result.total, page: result.page, pageSize: result.size })
}

// GET /api/issue/detail
routes['get:issue:detail'] = async ({ req, query }) => {
	const user = await optional_user(req)
	const guestToken = read_guest_token(req, query)
	const issueId = sanitize_id(query.id, '问题 id')
	const admin = user?.username === 'admin'
	return base.respSuccess({ msg: '查询成功', data: await get_issue_detail_async({ issueId, user, guestToken, admin }) })
}

// POST /api/issue/message
routes['post:issue:message'] = async ({ req, body }) => {
	const user = await optional_user(req)
	const guestToken = read_guest_token(req, body)
	require_guest_or_user(user, guestToken)
	const payload = sanitize_issue_message_payload(body)
	const result = await add_user_message_async({ ...payload, user, guestToken })
	return base.respSuccess({ msg: '补充已提交', data: result })
}

// POST /api/issue/guest-token — 仅用于无附件时提前获取匿名凭证（可为空实现）
routes['post:issue:guest-token'] = async ({ req }) => {
	const user = await optional_user(req)
	if (user?.userId) return base.respSuccess({ msg: '已登录', data: { guestToken: '' } })
	return base.respSuccess({ msg: '已生成匿名凭证', data: { guestToken: new_guest_token() } })
}

// GET /api/issue/attachment-url
routes['get:issue:attachment-url'] = async ({ req, query }) => {
	const user = await optional_user(req)
	const guestToken = read_guest_token(req, query)
	const admin = user?.username === 'admin'
	const result = await get_attachment_url_async({
		attachmentId: sanitize_id(query.id, '附件 id'),
		user,
		guestToken,
		admin,
	})
	return base.respSuccess({ msg: '查询成功', data: result })
}

// POST /api/issue/admin/select
routes['get:issue_admin:select'] = requireAdmin(async ({ req, query }) => {
	const filters = sanitize_issue_query(query)
	const result = await list_admin_issue_async(filters)
	return base.respSuccess({ msg: '查询成功', data: result.items, total: result.total, page: result.page, pageSize: result.size })
})

// GET /api/issue/admin/detail
routes['get:issue_admin:detail'] = requireAdmin(async ({ req, query }) => {
	const issueId = sanitize_id(query.id, '问题 id')
	const data = await get_issue_detail_async({ issueId, user: req.user, admin: true })
	return base.respSuccess({ msg: '查询成功', data })
})

// POST /api/issue/admin/status
routes['post:issue_admin:status'] = requireAdmin(async ({ req, body }) => {
	const result = await update_issue_status_async({
		issueId: sanitize_id(body.id ?? body.issueId, '问题 id'),
		status: sanitize_enum(body.status, ISSUE_STATUSES, '问题状态'),
		adminUser: req.user,
	})
	return base.respSuccess({ msg: '状态已更新', data: result })
})

// POST /api/issue/admin/priority
routes['post:issue_admin:priority'] = requireAdmin(async ({ req, body }) => {
	const result = await update_issue_priority_async({
		issueId: sanitize_id(body.id ?? body.issueId, '问题 id'),
		priority: sanitize_enum(body.priority, ISSUE_PRIORITIES, '优先级'),
		adminUser: req.user,
	})
	return base.respSuccess({ msg: '优先级已更新', data: result })
})

// POST /api/issue/admin/message — 公开回复 / 内部备注
routes['post:issue_admin:message'] = requireAdmin(async ({ req, body }) => {
	const isInternal = Boolean(body.isInternal ?? body.is_internal)
	const result = await add_admin_message_async({
		issueId: sanitize_id(body.id ?? body.issueId, '问题 id'),
		adminUser: req.user,
		content: sanitize_text(body.content, isInternal ? 3000 : 3000, '回复内容'),
		isInternal,
	})
	return base.respSuccess({ msg: isInternal ? '内部备注已保存' : '回复已发送', data: result })
})

// GET /api/issue/attachment-file — 同源短时签名代理，不暴露存储桶地址
routes['get:issue:attachment-file'] = async ({ req, query, resp }) => {
	const file = await read_attachment_for_proxy_async({
		attachmentId: query.id,
		expires: query.expires,
		signature: query.signature,
	})
	resp.setHeader('Content-Type', file.mimeType)
	resp.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(file.originalName)}`)
	resp.setHeader('Cache-Control', 'private, max-age=300')
	resp.setHeader('X-Content-Type-Options', 'nosniff')
	resp.end(file.buffer)
}

// GET /api/issue/admin/attachment-url
routes['get:issue_admin:attachment-url'] = requireAdmin(async ({ req, query }) => {
	const result = await get_attachment_url_async({
		attachmentId: sanitize_id(query.id, '附件 id'),
		user: req.user,
		admin: true,
	})
	return base.respSuccess({ msg: '查询成功', data: result })
})

export default async (req, resp) => {
	base.req = req
	base.resp = resp
	const { method, action, table, query, body } = base.getReqInfo()
	try {
		const handler = routes[`${method}:${table}:${action}`]
		if (!handler) return base.respFailure({ msg: `用户问题模块未知操作: ${method} ${table || ''}/${action || ''}` })
		return await handler({ req, resp, query, body })
	} catch (error) {
		if (error instanceof IssuePayloadError) return base.respFailure({ msg: error.message })
		console.error('用户问题模块异常:', error)
		return base.respFailure({ msg: '问题服务暂时不可用，请稍后重试' })
	}
}
