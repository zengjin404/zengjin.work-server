/**
 * 用户问题路由回归测试
 *
 * 路由键由 `${method}:${table}:${action}` 动态拼装，多段路径（upload-session /
 * attachment-url）极易写成下划线形式而 404。本测试锁定用户端与管理端的关键路径。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { generateAccessToken } from '#api_util/jwt.js'

vi.mock('#api_util/issue_store.js', () => ({
	create_issue_async: vi.fn(async () => ({ issueId: 'f1', guestToken: '' })),
	create_upload_session_async: vi.fn(async () => ({ sessionId: 's1', key: 'k1', uploadToken: 't1' })),
	complete_upload_session_async: vi.fn(async () => ({ id: 'a1' })),
	list_my_issue_async: vi.fn(async () => ({ items: [], total: 0, page: 1, size: 20 })),
	list_guest_issue_async: vi.fn(async () => ({ items: [{ id: 'f1' }], total: 1, page: 1, size: 20 })),
	get_issue_detail_async: vi.fn(async () => ({ id: 'f1' })),
	add_user_message_async: vi.fn(async () => ({ messageId: 'm1' })),
	get_attachment_url_async: vi.fn(async () => ({ url: '/api/issue/attachment-file?id=a1', expires: 300 })),
	read_attachment_for_proxy_async: vi.fn(async () => ({ buffer: Buffer.from('x'), mimeType: 'image/png', originalName: 'a.png' })),
	list_admin_issue_async: vi.fn(async () => ({ items: [], total: 0, page: 1, size: 20 })),
	update_issue_status_async: vi.fn(async () => ({})),
	add_admin_message_async: vi.fn(async () => ({})),
	update_issue_priority_async: vi.fn(async () => ({})),
	cleanup_expired_uploads_async: vi.fn(async () => 0),
	hash_ip: vi.fn(() => 'ip-hash'),
	new_guest_token: vi.fn(() => 'a'.repeat(64)),
}))

vi.mock('#api_util/notification_store.js', () => ({
	hit_rate_limit_async: vi.fn(async () => true),
}))

const admin_token = () => `Bearer ${generateAccessToken({ userId: 'admin001', username: 'admin' })}`
const user_token = () => `Bearer ${generateAccessToken({ userId: 'user001', username: 'tester' })}`

async function call_api(url, method, { headers = {}, body = {}, query = {} } = {}) {
	const { default: handler } = await import('../../api/_issue.js')
	const out = {}
	const resp = {
		status(code) {
			out.status = code
			return { json: data => (out.json = data) }
		},
		setHeader() {},
		end() {},
	}
	await handler({ url, method, query, body, headers }, resp)
	return out
}

beforeEach(() => {
	vi.resetModules()
})

describe('用户问题路由键', () => {
	it('upload-session 路径命中路由而不是未知操作', async () => {
		const res = await call_api('/api/issue/upload-session', 'POST', { headers: { authorization: user_token() } })
		expect(res.json.code).toBe(0)
		expect(res.json.data.sessionId).toBe('s1')
	})

	it('upload-complete 路径命中路由', async () => {
		const res = await call_api('/api/issue/upload-complete', 'POST', {
			headers: { authorization: user_token() },
			body: { sessionId: 's1' },
		})
		expect(res.json.code).toBe(0)
		expect(res.json.data.id).toBe('a1')
	})

	it('attachment-url 路径命中路由', async () => {
		const res = await call_api('/api/issue/attachment-url?id=a1', 'GET', { headers: { authorization: user_token() } })
		expect(res.json.code).toBe(0)
		expect(res.json.data.url).toContain('/api/issue/attachment-file')
	})

	it('匿名凭证可查询同一凭证下的问题列表', async () => {
		const res = await call_api('/api/issue/guest-list', 'GET', {
			headers: { 'x-issue-token': 'a'.repeat(64) },
		})
		expect(res.json.code).toBe(0)
		expect(res.json.total).toBe(1)
	})

	it('匿名列表缺少凭证时拒绝', async () => {
		const res = await call_api('/api/issue/guest-list', 'GET')
		expect(res.json.code).toBe(-1)
	})
})

describe('管理端附件路由与权限', () => {
	it('管理员可访问 admin/attachment-url', async () => {
		const res = await call_api('/api/issue/admin/attachment-url?id=a1', 'GET', { headers: { authorization: admin_token() } })
		expect(res.json.code).toBe(0)
	})

	it('普通用户访问 admin/attachment-url 被拒绝', async () => {
		const res = await call_api('/api/issue/admin/attachment-url?id=a1', 'GET', { headers: { authorization: user_token() } })
		expect(res.status).toBe(403)
		expect(res.json.code).toBe(-1)
	})
})
