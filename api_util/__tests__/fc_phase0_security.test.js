import { beforeEach, describe, expect, it, vi } from 'vitest'

import { generateAccessToken } from '#api_util/jwt.js'
import { assert_fc_managed_key, build_fc_storage_key, issue_fc_upload_token, sanitize_safe_name } from '#api_util/fc/storage.js'
import { resolve_static_path } from '#api_util/static_routes.js'

const provider = (await import('#api_util/_storage_provider.js')).default

function make_resp() {
	const out = { status: 200, json: null }
	const resp = {
		status(code) {
			out.status = code
			return resp
		},
		json(data) {
			out.json = data
			return resp
		},
		setHeader() {},
		end() {},
	}
	return { resp, out }
}

const user_token = () => `Bearer ${generateAccessToken({ userId: 'u001', username: 'player1', role: 'user' })}`
const admin_token = () => `Bearer ${generateAccessToken({ userId: 'a001', username: 'admin', role: 'admin' })}`

beforeEach(() => {
	vi.spyOn(provider, 'getUploadToken').mockImplementation((bucketKey, options = {}) => ({
		token: `mock-token-${bucketKey}`,
		bucket: `zengjin-${bucketKey}`,
		domain: `https://${bucketKey}.zengjin.work`,
		expires: options.expires || 3600,
		_options: options,
	}))
})

describe('Phase 0: 通用上传凭证接口 (/api/base/storage/token) 安全收紧', () => {
	it('未登录访问 token 接口返回 401', async () => {
		const storageHandler = (await import('../../api/_base/storage.js')).default
		const { resp, out } = make_resp()
		await storageHandler({ url: '/api/base/storage/token?bucket=file', method: 'GET', query: { action: ['base', 'storage', 'token'], bucket: 'file' }, headers: {}, body: {} }, resp)
		expect(out.status).toBe(401)
	})

	it('普通用户可申请 file 桶凭证，但申请 cdn / drive 返回 403', async () => {
		const storageHandler = (await import('../../api/_base/storage.js')).default

		const okResp = make_resp()
		await storageHandler({ url: '/api/base/storage/token?bucket=file', method: 'GET', query: { action: ['base', 'storage', 'token'], bucket: 'file' }, headers: { authorization: user_token() }, body: {} }, okResp.resp)
		expect(okResp.out.status).toBe(200)
		expect(okResp.out.json.code).toBe(0)

		for (const bucket of ['cdn', 'drive', 'issue', 'zengjin-issue']) {
			const denyResp = make_resp()
			await storageHandler(
				{ url: `/api/base/storage/token?bucket=${bucket}`, method: 'GET', query: { action: ['base', 'storage', 'token'], bucket }, headers: { authorization: user_token() }, body: {} },
				denyResp.resp,
			)
			expect(denyResp.out.status).toBe(403)
		}
	})

	it('管理员可申请 file / cdn / drive 凭证，但仍禁止 issue 桶', async () => {
		const storageHandler = (await import('../../api/_base/storage.js')).default

		for (const bucket of ['file', 'cdn', 'drive']) {
			const res = make_resp()
			await storageHandler(
				{ url: `/api/base/storage/token?bucket=${bucket}`, method: 'GET', query: { action: ['base', 'storage', 'token'], bucket }, headers: { authorization: admin_token() }, body: {} },
				res.resp,
			)
			expect(res.out.status).toBe(200)
			expect(res.out.json.code).toBe(0)
		}

		const issueRes = make_resp()
		await storageHandler(
			{ url: '/api/base/storage/token?bucket=issue', method: 'GET', query: { action: ['base', 'storage', 'token'], bucket: 'issue' }, headers: { authorization: admin_token() }, body: {} },
			issueRes.resp,
		)
		expect(issueRes.out.status).toBe(403)
	})
})

describe('Phase 0: FC 受限上传凭证与安全 Key 校验', () => {
	it('sanitize_safe_name 与 build_fc_storage_key 生成安全 ASCII Key，不含中文和空格', () => {
		expect(sanitize_safe_name('超级马里奥 (日版).nes')).toBe('asset')
		const key = build_fc_storage_key({ assetType: 'rom', platformCode: 'nes', originalName: 'Contra (USA) v1.0.nes' })
		expect(key).toMatch(/^apps\/fc\/rom\/nes\/\d+_[0-9a-f]{8}_Contra_USA_v1_0\.nes$/)
	})

	it('issue_fc_upload_token 签发单 Key 受限凭证并拒绝越权类型/扩展名/超限大小', () => {
		const res = issue_fc_upload_token({ assetType: 'cover', originalName: 'cover.webp', fileSize: 102400 })
		expect(res.key).toMatch(/^apps\/fc\/cover\/\d+_[0-9a-f]{8}_cover\.webp$/)
		expect(res.url).toBe(`https://cdn.zengjin.work/${res.key}`)
		expect(res.expires).toBe(600)

		expect(() => issue_fc_upload_token({ assetType: 'cores', originalName: 'fceumm.wasm', fileSize: 100 })).toThrow()
		expect(() => issue_fc_upload_token({ assetType: 'rom', platformCode: 'gba', originalName: 'a.nes', fileSize: 100 })).toThrow()
		expect(() => issue_fc_upload_token({ assetType: 'rom', platformCode: 'nes', originalName: 'a.exe', fileSize: 100 })).toThrow()
		expect(() => issue_fc_upload_token({ assetType: 'rom', platformCode: 'nes', originalName: 'a.nes', fileSize: 20 * 1024 * 1024 })).toThrow()
	})

	it('assert_fc_managed_key 阻止跨目录与受保护目录操作', () => {
		expect(assert_fc_managed_key('apps/fc/rom/nes/123_abcd_contra.nes')).toBe('apps/fc/rom/nes/123_abcd_contra.nes')
		expect(() => assert_fc_managed_key('apps/cards/image/a.png')).toThrow()
		expect(() => assert_fc_managed_key('apps/fc/cores/nes/fceumm_libretro.wasm')).toThrow()
		expect(() => assert_fc_managed_key('apps/fc/../cards/a.png')).toThrow()
	})

	it('POST /api/fc/assetToken 强制管理员鉴权', async () => {
		const fcHandler = (await import('../../api/_fc.js')).default

		const noAuth = make_resp()
		await fcHandler({ url: '/api/fc/assetToken', method: 'POST', query: { action: ['fc', 'assetToken'] }, headers: {}, body: { assetType: 'rom', originalName: 'a.nes', fileSize: 1024 } }, noAuth.resp)
		expect(noAuth.out.status).toBe(401)

		const userAuth = make_resp()
		await fcHandler(
			{ url: '/api/fc/assetToken', method: 'POST', query: { action: ['fc', 'assetToken'] }, headers: { authorization: user_token() }, body: { assetType: 'rom', originalName: 'a.nes', fileSize: 1024 } },
			userAuth.resp,
		)
		expect(userAuth.out.status).toBe(403)

		const adminAuth = make_resp()
		await fcHandler(
			{ url: '/api/fc/assetToken', method: 'POST', query: { action: ['fc', 'assetToken'] }, headers: { authorization: admin_token() }, body: { assetType: 'rom', originalName: 'a.nes', fileSize: 1024 } },
			adminAuth.resp,
		)
		expect(adminAuth.out.status).toBe(200)
		expect(adminAuth.out.json.code).toBe(0)
		expect(adminAuth.out.json.data.key).toMatch(/^apps\/fc\/rom\/nes\//)
	})
})

describe('Phase 0: /fc History 静态路由决策', () => {
	it('/fc 与深链均回退到 /fc/index.html，/fc/assets/* 保持静态资源', () => {
		expect(resolve_static_path('/fc')).toEqual({ type: 'file', path: '/fc/index.html' })
		expect(resolve_static_path('/fc/')).toEqual({ type: 'file', path: '/fc/index.html' })
		expect(resolve_static_path('/fc/game/abc123')).toEqual({ type: 'fallback', path: '/fc/index.html' })
		expect(resolve_static_path('/fc/play/abc123')).toEqual({ type: 'fallback', path: '/fc/index.html' })
		expect(resolve_static_path('/fc/assets/main.js')).toEqual({ type: 'file', path: '/fc/assets/main.js' })
	})
})
