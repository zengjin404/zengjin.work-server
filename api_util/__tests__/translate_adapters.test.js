import { beforeEach, describe, expect, it, vi } from 'vitest'

import db from '#api_util/db.js'
import {
	MAX_TEXT_LENGTH,
	build_aiTranslationPrompt,
	check_rateLimit,
	reset_rateLimit,
	select_translateServices_async,
	validate_translateParams,
} from '#api_util/translate_adapters.js'

describe('文本翻译参数校验 validate_translateParams', () => {
	it('拒绝空文本与超长文本', () => {
		expect(validate_translateParams({ text: '   ', targetLang: 'zh-CN', service: 'tx' }).ok).toBe(false)
		expect(
			validate_translateParams({
				text: 'a'.repeat(MAX_TEXT_LENGTH + 1),
				targetLang: 'zh-CN',
				service: 'tx',
			}).ok,
		).toBe(false)
	})

	it('拒绝 auto 作为目标语言及非法引擎/风格', () => {
		expect(validate_translateParams({ text: 'hi', targetLang: 'auto', service: 'tx' }).ok).toBe(false)
		expect(validate_translateParams({ text: 'hi', targetLang: 'zh-CN', service: 'unknown' }).ok).toBe(false)
		expect(validate_translateParams({ text: 'hi', targetLang: 'zh-CN', service: 'ai', style: 'poetic' }).ok).toBe(false)
	})

	it('合法参数通过校验并填充默认源语言和风格', () => {
		const res = validate_translateParams({ text: 'Hello world', targetLang: 'zh-CN', service: 'tx' })
		expect(res.ok).toBe(true)
		expect(res.data).toEqual({
			text: 'Hello world',
			sourceLang: 'auto',
			targetLang: 'zh-CN',
			style: 'standard',
			service: 'tx',
		})
	})
})

describe('限流与提示词构建', () => {
	beforeEach(() => {
		reset_rateLimit()
	})

	it('同一 IP 在窗口期内达到上限后拦截', () => {
		const now = 1000000
		for (let i = 0; i < 60; i++) {
			expect(check_rateLimit('127.0.0.1', now + i)).toBe(true)
		}
		expect(check_rateLimit('127.0.0.1', now + 100)).toBe(false)
		// 窗口期过后恢复
		expect(check_rateLimit('127.0.0.1', now + 61000)).toBe(true)
	})

	it('build_aiTranslationPrompt 包含目标语言与风格约束', () => {
		const naturalPrompt = build_aiTranslationPrompt({ sourceLang: 'en', targetLang: 'zh-CN', style: 'natural' })
		expect(naturalPrompt).toContain('英语')
		expect(naturalPrompt).toContain('简体中文')
		expect(naturalPrompt).toContain('母语者自然的日常表达方式')
	})

	it('select_translateServices_async 返回公开能力清单且不泄露密钥', async () => {
		const querySpy = vi.spyOn(db, 'query').mockResolvedValue({ rows: [] })
		try {
			const services = await select_translateServices_async()
			expect(Array.isArray(services)).toBe(true)
			expect(services.length).toBeGreaterThanOrEqual(6)
			for (const item of services) {
				expect(item).toHaveProperty('id')
				expect(item).toHaveProperty('name')
				expect(typeof item.available).toBe('boolean')
				expect(item).not.toHaveProperty('key')
				expect(item).not.toHaveProperty('secretKey')
			}
		} finally {
			querySpy.mockRestore()
		}
	})
})
