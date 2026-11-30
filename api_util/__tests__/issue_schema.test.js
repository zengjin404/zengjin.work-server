/**
 * 用户问题 —— 入参与状态机安全测试
 *
 * 重点覆盖：
 *  - page_url 只保留可信站点，敏感 query 与 hash 必须剥离
 *  - 联系方式格式校验
 *  - 附件 id 去重、数量上限
 *  - 状态迁移白名单
 *  - 匿名凭证格式与消息载荷字段兼容
 */
import { describe, expect, it } from 'vitest'

import {
	IssuePayloadError,
	assert_status_transition,
	sanitize_guest_token,
	sanitize_issue_create_payload,
	sanitize_issue_message_payload,
	sanitize_issue_query,
	sanitize_page_url,
} from '#api_util/issue_schema.js'

describe('问题 URL 清洗', () => {
	it('剥离敏感查询参数与 hash', () => {
		const url = sanitize_page_url('https://zengjin.work/cards/?from=test&token=abc&access_token=x&session=s#/play')
		expect(url).toBe('https://zengjin.work/cards/?from=test')
	})

	it('拒绝非可信站点与非 http(s) 协议', () => {
		expect(sanitize_page_url('https://evil.example/issue?token=1')).toBe('')
		expect(sanitize_page_url('javascript:alert(1)')).toBe('')
	})

	it('接受带端口的本地开发地址', () => {
		expect(sanitize_page_url('http://localhost:10000/cards/?token=secret')).toBe('http://localhost:10000/cards/')
	})
})

describe('问题创建载荷', () => {
	it('邮箱格式不合法时拒绝', () => {
		expect(() => sanitize_issue_create_payload({ content: '内容', contactType: 'email', contactValue: 'not-an-email' })).toThrow(IssuePayloadError)
	})

	it('附件 id 去重并限制最多 3 个', () => {
		const payload = sanitize_issue_create_payload({ content: '内容', attachmentIds: ['a1', 'a1', 'a2'] })
		expect(payload.attachmentIds).toEqual(['a1', 'a2'])
		expect(() => sanitize_issue_create_payload({ content: '内容', attachmentIds: ['a1', 'a2', 'a3', 'a4'] })).toThrow(IssuePayloadError)
	})

	it('忽略客户端伪造的受保护字段', () => {
		const payload = sanitize_issue_create_payload({
			content: '内容',
			status: 'resolved',
			priority: 'urgent',
			user_id: 'forged',
			guest_token_hash: 'forged',
		})
		expect(payload).not.toHaveProperty('status')
		expect(payload).not.toHaveProperty('priority')
		expect(payload).not.toHaveProperty('user_id')
		expect(payload).not.toHaveProperty('guest_token_hash')
	})
})

describe('问题状态机', () => {
	it('允许合法迁移', () => {
		expect(assert_status_transition('pending', 'processing')).toBe('processing')
		expect(assert_status_transition('waiting_user', 'processing')).toBe('processing')
	})

	it('拒绝跳级或非法状态', () => {
		expect(() => assert_status_transition('pending', 'resolved')).not.toThrow()
		expect(() => assert_status_transition('resolved', 'replied')).toThrow(IssuePayloadError)
		expect(() => assert_status_transition('pending', 'unknown')).toThrow(IssuePayloadError)
	})
})

describe('匿名凭证与消息载荷', () => {
	it('只接受 64 位小写十六进制凭证', () => {
		expect(sanitize_guest_token('a'.repeat(64))).toBe('a'.repeat(64))
		expect(() => sanitize_guest_token('A'.repeat(64))).toThrow(IssuePayloadError)
		expect(() => sanitize_guest_token('short')).toThrow(IssuePayloadError)
	})

	it('兼容 issueId / issue_id / id 三种字段名', () => {
		expect(sanitize_issue_message_payload({ issueId: 'f1', content: '补充' }).issueId).toBe('f1')
		expect(sanitize_issue_message_payload({ issue_id: 'f2', content: '补充' }).issueId).toBe('f2')
		expect(sanitize_issue_message_payload({ id: 'f3', content: '补充' }).issueId).toBe('f3')
	})
})

describe('问题查询载荷', () => {
	it('分页参数被夹在安全范围内', () => {
		const query = sanitize_issue_query({ page: '0', size: '9999' })
		expect(query.page).toBe(1)
		expect(query.size).toBe(100)
	})
})
