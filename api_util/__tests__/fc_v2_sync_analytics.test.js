import { beforeEach, describe, expect, it, vi } from 'vitest'

import { generateAccessToken } from '#api_util/jwt.js'
import { FC_SAVE_BUCKET, assert_user_save_key, normalize_save_meta } from '#api_util/fc/saves.js'
import { sanitize_player_settings } from '#api_util/fc/sync.js'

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

const user_headers = (uid = 'u01') => ({ authorization: `Bearer ${generateAccessToken({ userId: uid, username: 'player1', role: 'user' })}` })
const admin_headers = () => ({ authorization: `Bearer ${generateAccessToken({ userId: 'a01', username: 'admin', role: 'admin' })}` })

beforeEach(() => {
	mockQuery.mockReset()
	mockConnect.mockReset()
	db.query = (...args) => mockQuery(...args)
	db.connect = (...args) => mockConnect(...args)

	vi.spyOn(provider, 'getBucketName').mockReturnValue('zengjin-file')
	vi.spyOn(provider, 'getUploadToken').mockImplementation((bucketKey, options = {}) => ({
		token: `mock-token-${bucketKey}`,
		bucket: 'zengjin-file',
		domain: 'https://mock-storage.invalid',
		expires: options.expires || 600,
	}))
	vi.spyOn(provider, 'statFile').mockResolvedValue({ fsize: 4096, mimeType: 'application/octet-stream' })
	vi.spyOn(provider, 'getPrivateDownloadUrl').mockReturnValue('https://mock-storage.invalid/fc_saves/u01/g1/1.bin?e=1&token=sig')
	vi.spyOn(provider, 'deleteFile').mockClear().mockResolvedValue({})
})

describe('FC V2: 鉴权边界', () => {
	const userEndpoints = [
		['POST', 'userSync'],
		['POST', 'userFavorite'],
		['POST', 'userHistoryRemove'],
		['POST', 'userHistoryClear'],
		['POST', 'userSettingSave'],
		['GET', 'userSaves'],
		['POST', 'userSaveToken'],
		['POST', 'userSaveCommit'],
		['POST', 'userSaveDownload'],
		['POST', 'userSaveDelete'],
	]

	for (const [method, action] of userEndpoints) {
		it(`${method} ${action} 未登录返回 401`, async () => {
			const res = await call_fc(method, action)
			expect(res.status).toBe(401)
		})
	}

	it('GET adminAnalytics 游客返回 401，普通用户返回 403', async () => {
		expect((await call_fc('GET', 'adminAnalytics')).status).toBe(401)
		expect((await call_fc('GET', 'adminAnalytics', { headers: user_headers() })).status).toBe(403)
	})
})

describe('FC V2: 云同步参数白名单与幂等合并', () => {
	it('sanitize_player_settings 拒绝未知字段、越界连发与非法键码', () => {
		expect(() => sanitize_player_settings({ evil: 1 })).toThrow()
		expect(() => sanitize_player_settings({ turboDelay: 99 })).toThrow()
		expect(() => sanitize_player_settings({ keysP1: { up: 'bad-code!' } })).toThrow()

		const clean = sanitize_player_settings({
			turboDelay: 5,
			muted: true,
			keysP1: { up: 'KeyW', a: 'KeyK' },
			hotkeys: { pause: 'Space' },
			display: { aspect: '4:3', shader: 'xbrz', palette: 'sony-cxa2025as-us', pixelated: true, crt: false },
		})
		expect(clean.turboDelay).toBe(5)
		expect(clean.muted).toBe(true)
		expect(clean.display).toEqual({
			aspect: '4:3',
			shader: 'xbrz',
			palette: 'sony-cxa2025as-us',
			pixelated: true,
			crt: false,
		})

		expect(() => sanitize_player_settings({ display: { aspect: '21:9' } })).toThrow()
		expect(() => sanitize_player_settings({ display: { shader: 'evil_shader' } })).toThrow()
		expect(() => sanitize_player_settings({ display: { palette: 'evil_palette' } })).toThrow()
		expect(() => sanitize_player_settings({ display: { bad: 1 } })).toThrow()
	})

	it('POST userSync 过滤不存在游戏 ID 并以会话 userId 合并返回全集', async () => {
		mockQuery.mockImplementation(async sql => {
			if (sql.includes('SELECT id FROM fc_game')) return { rows: [{ id: 'g1' }] }
			if (sql.includes('FROM fc_user_favorite')) {
				return { rows: [{ game_id: 'g1', name: '魂斗罗', cover: '', platform_code: 'nes', favorited_at: '2026-12-26 10:00:00' }] }
			}
			if (sql.includes('FROM fc_user_history')) {
				return { rows: [{ game_id: 'g1', name: '魂斗罗', cover: '', platform_code: 'nes', rom_id: 'r1', rom_label: '美版', play_count: 3, total_duration_sec: 120, last_played_at: '2026-12-26 11:00:00' }] }
			}
			if (sql.includes('FROM fc_user_setting')) {
				return { rows: [{ settings: { turboDelay: 4 }, update_time: '2026-12-26 09:00:00' }] }
			}
			return { rows: [] }
		})

		const res = await call_fc('POST', 'userSync', {
			headers: user_headers('u01'),
			body: {
				userId: 'evil_spoof', // 必须被忽略
				favorites: [
					{ game_id: 'g1', favorited_at: Date.now() },
					{ game_id: 'g_deleted', favorited_at: Date.now() },
				],
				history: [{ game_id: 'g1', rom_id: 'r1', rom_label: '美版', play_count: 2 }],
			},
		})
		expect(res.json.code).toBe(0)
		expect(res.json.data.favorites).toHaveLength(1)
		expect(res.json.data.history[0].play_count).toBe(3)
		expect(res.json.data.settings.turboDelay).toBe(4)

		const insertFavCall = mockQuery.mock.calls.find(c => String(c[0]).includes('INSERT INTO fc_user_favorite'))
		expect(insertFavCall[1][1]).toBe('u01')
	})
})

describe('FC V2: 云存档桶边界、配额与归属校验', () => {
	it('云存档强制落 file 桶（zengjin-file）且路径校验阻止跨用户越权', () => {
		expect(FC_SAVE_BUCKET).toBe('file')
		expect(assert_user_save_key('fc_saves/u01/g1/123_abc.bin', 'u01', 'g1')).toBe('fc_saves/u01/g1/123_abc.bin')
		expect(() => assert_user_save_key('fc_saves/u02/g1/123_abc.bin', 'u01', 'g1')).toThrow()
		expect(() => assert_user_save_key('apps/fc/rom/nes/x.nes', 'u01', 'g1')).toThrow()
		expect(() => assert_user_save_key('fc_saves/u01/../u02/g1/x.bin', 'u01', 'g1')).toThrow()

		const meta = normalize_save_meta({ platform_code: 'nes', game_id: 'g1', rom_checksum: 'sha1', core_name: 'fceumm', core_version: 'v1.22.2', save_type: 'state', slot_index: 2 })
		expect(meta.saveKey).toBe('nes::g1::sha1::fceumm::v1.22.2::state::2')
	})

	it('userSaveToken 超出单文件上限或用户数量配额时拒绝签发', async () => {
		const tooBig = await call_fc('POST', 'userSaveToken', {
			headers: user_headers('u01'),
			body: { game_id: 'g1', save_type: 'state', slot_index: 1, fileSize: 5 * 1024 * 1024 },
		})
		expect(tooBig.json.code).toBe(-1)
		expect(tooBig.json.msg).toContain('上限')

		mockQuery.mockResolvedValueOnce({ rows: [{ cnt: 100, used_bytes: 1024 }] })
		const overCount = await call_fc('POST', 'userSaveToken', {
			headers: user_headers('u01'),
			body: { game_id: 'g1', save_type: 'state', slot_index: 1, fileSize: 2048 },
		})
		expect(overCount.json.code).toBe(-1)
		expect(overCount.json.msg).toContain('100')
	})

	it('userSaveDownload 跨用户查无记录拒绝返回签名链接', async () => {
		mockQuery.mockResolvedValueOnce({ rows: [] })
		const res = await call_fc('POST', 'userSaveDownload', {
			headers: user_headers('u02'),
			body: { id: 'sv_1' },
		})
		expect(res.json.code).toBe(-1)
		expect(provider.getPrivateDownloadUrl).not.toHaveBeenCalled()
	})
})

describe('FC V2: 数据采集与后台分析', () => {
	it('statsEvents 拒绝非法事件类型并合并合法重复事件', async () => {
		const bad = await call_fc('POST', 'statsEvents', { body: { events: [{ type: 'hack_event' }] } })
		expect(bad.json.code).toBe(-1)

		mockQuery.mockResolvedValue({ rows: [] })
		const ok = await call_fc('POST', 'statsEvents', {
			body: {
				events: [
					{ type: 'search', objectId: '魂斗罗' },
					{ type: 'search', objectId: ' 魂斗罗 ' },
					{ type: 'game_view', objectId: 'g1' },
				],
			},
		})
		expect(ok.json.code).toBe(0)
		expect(ok.json.data.count).toBe(3)
		// 两条同名 search 应合并为一次 UPSERT，加上 game_view 共 2 次 SQL
		expect(mockQuery).toHaveBeenCalledTimes(2)
	})

	it('playSession 兼容游客与登录用户并校验 requestId 与时长范围', async () => {
		const badReq = await call_fc('POST', 'playSession', { body: { requestId: 'x', gameId: 'g1', durationSec: 10 } })
		expect(badReq.json.code).toBe(-1)

		mockQuery.mockImplementation(async sql => {
			if (sql.includes('SELECT id, duration_sec FROM fc_play_session')) return { rows: [] }
			if (sql.includes('SELECT id FROM fc_game')) return { rows: [{ id: 'g1' }] }
			return { rows: [] }
		})
		const ok = await call_fc('POST', 'playSession', {
			headers: user_headers('u01'),
			body: { requestId: 'sess_123456', gameId: 'g1', durationSec: 120, saveCount: 2, deviceType: 'pc' },
		})
		expect(ok.json.code).toBe(0)
		expect(ok.json.data.saved).toBe(true)
		const histSql = mockQuery.mock.calls.find(c => String(c[0]).includes('INSERT INTO fc_user_history'))?.[0] || ''
		expect(histSql).not.toContain('play_count = fc_user_history.play_count +')
	})

	it('GET adminAnalytics 对管理员返回完整 KPI、趋势、云同步统计与存储占用排行', async () => {
		mockQuery.mockImplementation(async sql => {
			if (sql.includes('AS session_count')) {
				return { rows: [{ session_count: 10, active_users: 2, active_guests: 5, user_sessions: 4, guest_sessions: 6, total_duration_sec: 1200, avg_duration_sec: 120, session_saves: 3 }] }
			}
			if (sql.includes('AS save_count') && sql.includes('AS favorite_total')) {
				return { rows: [{ save_count: 8, save_users: 2, save_bytes: 65536, favorite_total: 12, favorite_users: 3, history_total: 15, setting_users: 2 }] }
			}
			if (sql.includes('LEFT JOIN base_user')) {
				return { rows: [{ user_id: 'u01', display_name: '玩家A', username: 'p1', save_count: 5, used_bytes: 40960 }] }
			}
			return { rows: [] }
		})
		const res = await call_fc('GET', 'adminAnalytics', {
			headers: admin_headers(),
			query: { startDate: '2026-12-20', endDate: '2026-12-26' },
		})
		expect(res.json.code).toBe(0)
		expect(res.json.data.kpi.sessions).toBe(10)
		expect(res.json.data.trend).toHaveLength(7)
		expect(res.json.data.cloudSummary.save_count).toBe(8)
		expect(res.json.data.topStorageUsers).toHaveLength(1)
		expect(res.json.data.topStorageUsers[0].used_bytes).toBe(40960)
	})

	it('adminGameHardDelete 仅允许回收站游戏彻底删除，adminAssetCleanupUntracked 拒绝受保护与已登记 Key', async () => {
		const fakeClient = {
			query: vi.fn(async sql => {
				if (sql.includes('SELECT id, delete_time FROM fc_game')) {
					return { rows: [{ id: 'g1', delete_time: null }] }
				}
				return { rows: [] }
			}),
			release: vi.fn(),
		}
		mockConnect.mockResolvedValueOnce(fakeClient)
		const denied = await call_fc('POST', 'adminGameHardDelete', {
			headers: admin_headers(),
			body: { id: 'g1' },
		})
		expect(denied.json.code).toBe(-1)
		expect(denied.json.msg).toContain('回收站')

		const badCore = await call_fc('POST', 'adminAssetCleanupUntracked', {
			headers: admin_headers(),
			body: { keys: ['apps/fc/cores/nes/fceumm_libretro.wasm'] },
		})
		expect(badCore.json.code).toBe(-1)

		mockQuery.mockResolvedValueOnce({ rows: [{ storage_key: 'apps/fc/cover/tracked.png' }] })
		const ok = await call_fc('POST', 'adminAssetCleanupUntracked', {
			headers: admin_headers(),
			body: { keys: ['apps/fc/cover/tracked.png', 'apps/fc/cover/orphan.png'] },
		})
		expect(ok.json.code).toBe(0)
		expect(ok.json.data.deleted).toEqual(['apps/fc/cover/orphan.png'])
		expect(ok.json.data.skipped).toHaveLength(1)
	})
})
