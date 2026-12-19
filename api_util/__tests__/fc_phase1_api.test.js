import { beforeEach, describe, expect, it, vi } from 'vitest'

import { generateAccessToken } from '#api_util/jwt.js'

const db = (await import('#api_util/db.js')).default
const provider = (await import('#api_util/_storage_provider.js')).default
const fcHandler = (await import('../../api/_fc.js')).default

const mockQuery = vi.fn()
const mockConnect = vi.fn()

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

async function call_fc(method, action, { query = {}, body = {}, headers = {} } = {}) {
	const { resp, out } = make_resp()
	await fcHandler({ url: `/api/fc/${action}`, method, query: { action: ['fc', action], ...query }, body, headers }, resp)
	return out
}

const user_headers = () => ({ authorization: `Bearer ${generateAccessToken({ userId: 'u01', username: 'player1', role: 'user' })}` })
const admin_headers = () => ({ authorization: `Bearer ${generateAccessToken({ userId: 'a01', username: 'admin', role: 'admin' })}` })

beforeEach(() => {
	mockQuery.mockReset()
	mockConnect.mockReset()
	db.query = (...args) => mockQuery(...args)
	db.connect = (...args) => mockConnect(...args)

	vi.spyOn(provider, 'statFile').mockResolvedValue({ fsize: 40960, mimeType: 'application/octet-stream' })
	vi.spyOn(provider, 'deleteFile').mockClear().mockResolvedValue({})
})

describe('Phase 1: FC 管理接口鉴权覆盖', () => {
	const adminActions = [
		['GET', 'adminOverview'],
		['GET', 'adminGames'],
		['GET', 'adminAssetInspect'],
		['POST', 'adminGameInsert'],
		['POST', 'adminGamePublish'],
		['POST', 'adminAssetRegister'],
		['POST', 'adminAssetCleanup'],
	]

	for (const [method, action] of adminActions) {
		it(`${method} ${action} 未登录返回 401，普通用户返回 403`, async () => {
			const unauth = await call_fc(method, action)
			expect(unauth.status).toBe(401)

			const forbidden = await call_fc(method, action, { headers: user_headers() })
			expect(forbidden.status).toBe(403)
		})
	}
})

describe('Phase 1: 资产查重、登记、孤立清理与事务回滚', () => {
	it('登记资产时校验七牛对象存在性，不存在则拒绝', async () => {
		vi.spyOn(provider, 'statFile').mockResolvedValueOnce(null)
		const res = await call_fc('POST', 'adminAssetRegister', {
			headers: admin_headers(),
			body: { assetType: 'rom', platformCode: 'nes', storageKey: 'apps/fc/rom/nes/123_abcd_contra.nes', originalName: 'contra.nes' },
		})
		expect(res.json.code).toBe(-1)
		expect(res.json.msg).toContain('未找到')
	})

	it('登记资产拒绝越权目录 Key 与受保护 cores/ 目录', async () => {
		const res1 = await call_fc('POST', 'adminAssetRegister', {
			headers: admin_headers(),
			body: { assetType: 'cover', storageKey: 'apps/cards/image/a.png', originalName: 'a.png' },
		})
		expect(res1.json.code).toBe(-1)

		const res2 = await call_fc('POST', 'adminAssetRegister', {
			headers: admin_headers(),
			body: { assetType: 'rom', platformCode: 'nes', storageKey: 'apps/fc/cores/nes/fceumm.nes', originalName: 'fceumm.nes' },
		})
		expect(res2.json.code).toBe(-1)
	})

	it('SHA-256 查重命中返回可复用资产；重复 storage_key / sha256 写库冲突返回友好提示', async () => {
		const sha = 'a'.repeat(64)
		mockQuery.mockResolvedValueOnce({ rows: [{ id: 'ast_1', asset_type: 'rom', sha256: sha, url: 'https://cdn.zengjin.work/apps/fc/rom/nes/x.nes' }] })

		const checkRes = await call_fc('POST', 'adminAssetCheck', {
			headers: admin_headers(),
			body: { assetType: 'rom', platformCode: 'nes', sha256: sha },
		})
		expect(checkRes.json.code).toBe(0)
		expect(checkRes.json.data.exists).toBe(true)
		expect(checkRes.json.data.asset.id).toBe('ast_1')

		mockQuery.mockRejectedValueOnce(Object.assign(new Error('duplicate key'), { code: '23505' }))
		const dupRes = await call_fc('POST', 'adminAssetRegister', {
			headers: admin_headers(),
			body: { assetType: 'rom', platformCode: 'nes', storageKey: 'apps/fc/rom/nes/123_abcd_x.nes', originalName: 'x.nes', sha256: sha },
		})
		expect(dupRes.json.code).toBe(-1)
		expect(dupRes.json.msg).toContain('已存在')
	})

	it('清理资产时存在游戏引用则拒绝；0 引用才允许物理删除七牛并标记 deleted', async () => {
		mockQuery
			.mockResolvedValueOnce({ rows: [{ id: 'ast_1', storage_key: 'apps/fc/rom/nes/123_abcd_x.nes', status: 'active' }] })
			.mockResolvedValueOnce({ rows: [{ cnt: 1 }] })

		const denyRes = await call_fc('POST', 'adminAssetCleanup', {
			headers: admin_headers(),
			body: { assetId: 'ast_1' },
		})
		expect(denyRes.json.code).toBe(-1)
		expect(denyRes.json.msg).toContain('仍被游戏引用')
		expect(provider.deleteFile).not.toHaveBeenCalled()

		mockQuery
			.mockResolvedValueOnce({ rows: [{ id: 'ast_1', storage_key: 'apps/fc/rom/nes/123_abcd_x.nes', status: 'active' }] })
			.mockResolvedValueOnce({ rows: [{ cnt: 0 }] })
			.mockResolvedValueOnce({ rows: [] })

		const okRes = await call_fc('POST', 'adminAssetCleanup', {
			headers: admin_headers(),
			body: { assetId: 'ast_1' },
		})
		expect(okRes.json.code).toBe(0)
		expect(provider.deleteFile).toHaveBeenCalledWith('cdn', 'apps/fc/rom/nes/123_abcd_x.nes')
	})

	it('新增游戏多表事务失败时执行 ROLLBACK 并释放连接', async () => {
		const clientQueries = []
		const release = vi.fn()
		mockConnect.mockResolvedValueOnce({
			async query(sql) {
				clientQueries.push(sql)
				if (sql.includes('INSERT INTO fc_game_category')) throw new Error('fk violation')
				return { rows: [] }
			},
			release,
		})

		const res = await call_fc('POST', 'adminGameInsert', {
			headers: admin_headers(),
			body: { name: '魂斗罗', categoryIds: ['cat_missing'] },
		})
		expect(res.json.code).toBe(-1)
		expect(clientQueries[0]).toBe('BEGIN')
		expect(clientQueries).toContain('ROLLBACK')
		expect(release).toHaveBeenCalledTimes(1)
	})
})

describe('Phase 1: 公开查询隔离、发布校验与防刷统计', () => {
	it('草稿/下架游戏在公开 detail 与 play 中不可见', async () => {
		mockQuery.mockResolvedValueOnce({ rows: [] })
		const detailRes = await call_fc('GET', 'detail', { query: { id: 'g_draft' } })
		expect(detailRes.json.code).toBe(-1)
		expect(detailRes.json.msg).toContain('未发布')

		mockQuery.mockResolvedValueOnce({ rows: [] })
		const playRes = await call_fc('POST', 'play', { body: { gameId: 'g_draft' } })
		expect(playRes.json.code).toBe(-1)
	})

	it('非法分页与排序参数被拒绝', async () => {
		const badPage = await call_fc('GET', 'list', { query: { page: '0' } })
		expect(badPage.json.code).toBe(-1)

		const badSort = await call_fc('GET', 'list', { query: { sort: 'drop_table' } })
		expect(badSort.json.code).toBe(-1)
	})

	it('发布游戏缺少默认 ROM 时拒绝发布', async () => {
		mockQuery.mockResolvedValueOnce({ rows: [{ id: 'g1', has_default_rom: false }] })
		const res = await call_fc('POST', 'adminGamePublish', {
			headers: admin_headers(),
			body: { id: 'g1' },
		})
		expect(res.json.code).toBe(-1)
		expect(res.json.msg).toContain('默认 ROM')
	})

	it('有效启动统计在 60s 防刷窗口内不重复计数', async () => {
		mockQuery.mockResolvedValue({ rows: [{ id: 'g_pub_1' }] })
		const first = await call_fc('POST', 'play', { body: { gameId: 'g_pub_1' } })
		expect(first.json.code).toBe(0)
		expect(first.json.data.counted).toBe(true)

		const second = await call_fc('POST', 'play', { body: { gameId: 'g_pub_1' } })
		expect(second.json.code).toBe(0)
		expect(second.json.data.counted).toBe(false)
	})
})

describe('Phase 3: 后台增强校验（关联检查、失效资产、幂等清理）', () => {
	it('分类/标签存在关联游戏时默认拒绝删除', async () => {
		mockQuery.mockResolvedValueOnce({ rows: [{ cnt: 2 }] })
		const catRes = await call_fc('POST', 'adminCategoryDelete', { headers: admin_headers(), body: { id: 'cat_1' } })
		expect(catRes.json.code).toBe(-1)
		expect(catRes.json.msg).toContain('关联')

		mockQuery.mockResolvedValueOnce({ rows: [{ cnt: 3 }] })
		const tagRes = await call_fc('POST', 'adminTagDelete', { headers: admin_headers(), body: { id: 'tag_1' } })
		expect(tagRes.json.code).toBe(-1)
		expect(tagRes.json.msg).toContain('关联')
	})

	it('取消待清理 adminAssetUnmarkPending 与七牛已删恢复清理', async () => {
		mockQuery.mockResolvedValueOnce({ rows: [{ id: 'ast_1', status: 'active' }] })
		const unmarkRes = await call_fc('POST', 'adminAssetUnmarkPending', { headers: admin_headers(), body: { assetId: 'ast_1' } })
		expect(unmarkRes.json.code).toBe(0)
		expect(unmarkRes.json.data.status).toBe('active')

		// 模拟七牛对象已不存在（statFile 返回 null），仍可安全将库状态恢复为 deleted
		vi.spyOn(provider, 'statFile').mockResolvedValueOnce(null)
		mockQuery
			.mockResolvedValueOnce({ rows: [{ id: 'ast_2', storage_key: 'apps/fc/cover/123_a.png', status: 'pending_delete' }] })
			.mockResolvedValueOnce({ rows: [{ cnt: 0 }] })
			.mockResolvedValueOnce({ rows: [] })

		const cleanupRes = await call_fc('POST', 'adminAssetCleanup', { headers: admin_headers(), body: { assetId: 'ast_2' } })
		expect(cleanupRes.json.code).toBe(0)
		expect(provider.deleteFile).not.toHaveBeenCalled()
	})
})

describe('Phase 4: 公开接口分类计数与字段脱敏', () => {
	it('GET categories 聚合已发布游戏数 game_count', async () => {
		mockQuery.mockResolvedValueOnce({
			rows: [{ id: 'cat_1', name: '动作', slug: 'action', description: '', sort: 10, game_count: 5 }],
		})
		const res = await call_fc('GET', 'categories')
		expect(res.json.code).toBe(0)
		expect(res.json.data[0].game_count).toBe(5)
		expect(mockQuery.mock.calls[0][0]).toContain('game_count')
	})

	it('GET detail 脱敏内部字段（storage_key / asset_status / link_id / delete_time）', async () => {
		mockQuery
			.mockResolvedValueOnce({
				rows: [
					{
						id: 'g_pub_1',
						name: '魂斗罗',
						status: 'published',
						delete_time: null,
						platform_code: 'nes',
						platform_name: 'FC 红白机',
					},
				],
			})
			.mockResolvedValueOnce({ rows: [] })
			.mockResolvedValueOnce({ rows: [] })
			.mockResolvedValueOnce({
				rows: [
					{
						link_id: 'lnk_1',
						game_id: 'g_pub_1',
						asset_id: 'ast_rom_1',
						usage: 'rom',
						version_label: '美版',
						is_default: true,
						sort: 0,
						url: 'https://cdn.zengjin.work/apps/fc/rom/nes/contra.nes',
						storage_key: 'apps/fc/rom/nes/contra.nes',
						original_name: 'contra.nes',
						extension: 'nes',
						file_size: 131072,
						sha256: 'b'.repeat(64),
						asset_status: 'active',
					},
				],
			})

		const res = await call_fc('GET', 'detail', { query: { id: 'g_pub_1' } })
		expect(res.json.code).toBe(0)
		const detail = res.json.data
		expect(detail.delete_time).toBeUndefined()
		expect(detail.roms).toHaveLength(1)
		expect(detail.roms[0].storage_key).toBeUndefined()
		expect(detail.roms[0].asset_status).toBeUndefined()
		expect(detail.roms[0].link_id).toBeUndefined()
		expect(detail.roms[0].sha256).toBe('b'.repeat(64))
	})
})
