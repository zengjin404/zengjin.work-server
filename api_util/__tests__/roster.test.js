import { describe, expect, it, vi } from 'vitest'

vi.mock('#api_util/auth_middleware.js', () => ({
	requireAuth: fn => fn,
}))

vi.mock('#api_util/base.js', () => ({
	default: {
		req: null,
		resp: null,
		getId: () => 'id_' + Math.random().toString(36).slice(2, 10),
		getReqInfo() {
			const req = this.req
			const method = String(req?.method || 'GET').toLowerCase()
			const action = req?.query?.action?.[1] || ''
			return { method, action, query: req?.query || {}, body: req?.body || {} }
		},
		respSuccess({ data = null, msg = '操作成功' } = {}) {
			return this.resp.json({ code: 0, msg, data })
		},
		respFailure({ msg = '操作失败' } = {}) {
			return this.resp.json({ code: -1, msg, data: null })
		},
	},
}))

const mockQuery = vi.fn()
const mockClientQuery = vi.fn()
const mockRelease = vi.fn()

vi.mock('#api_util/db.js', () => ({
	default: {
		query: (...args) => mockQuery(...args),
		connect: async () => ({
			query: (...args) => mockClientQuery(...args),
			release: mockRelease,
		}),
	},
}))

import handler from '../../api/_roster.js'

function makeRes() {
	const out = { statusCode: 200, body: null }
	return {
		status(code) {
			out.statusCode = code
			return this
		},
		json(data) {
			out.body = data
			return out
		},
	}
}

describe('api/_roster.js 权限隔离与事务校验', () => {
	it('跨用户访问他人名册学生时返回拒绝且不泄露数据', async () => {
		mockQuery.mockReset()
		mockQuery.mockResolvedValueOnce({ rows: [] }) // find_owned_roster_async 返回空

		const req = {
			method: 'GET',
			query: { action: ['roster', 'students'], rosterId: 'other_roster' },
			user: { userId: 'user_a' },
		}
		const res = await handler(req, makeRes())
		expect(res.body.code).toBe(-1)
		expect(res.body.msg).toContain('无权')
		expect(mockQuery).toHaveBeenCalledTimes(1)
		expect(mockQuery.mock.calls[0][1]).toEqual(['other_roster', 'user_a'])
	})

	it('批量导入支持保留重名并在异常时整批回滚', async () => {
		mockClientQuery.mockReset()
		mockRelease.mockReset()

		mockClientQuery
			.mockResolvedValueOnce({}) // BEGIN
			.mockResolvedValueOnce({ rows: [{ id: 'r1', user_id: 'u1' }] }) // owned
			.mockResolvedValueOnce({ rows: [{ max_sort: 0 }] }) // max_sort
			.mockResolvedValueOnce({ rows: [{ id: 's1', name: '张三' }] })
			.mockRejectedValueOnce(new Error('db write error')) // 第二条写入失败触发 ROLLBACK
			.mockResolvedValueOnce({}) // ROLLBACK

		const req = {
			method: 'POST',
			query: { action: ['roster', 'studentBatchImport'] },
			body: { rosterId: 'r1', names: ['张三', '张三'] },
			user: { userId: 'u1' },
		}
		const res = await handler(req, makeRes())
		expect(res.body.code).toBe(-1)
		expect(mockClientQuery.mock.calls.some(call => call[0] === 'ROLLBACK')).toBe(true)
		expect(mockRelease).toHaveBeenCalledTimes(1)
	})
})
