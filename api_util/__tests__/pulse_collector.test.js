import { EventEmitter } from 'node:events'
import { readFile } from 'node:fs/promises'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { BACKUP_EXCLUDED_TABLES } from '../../api/_base/backup.js'
import pulseHandler from '../../api/_pulse.js'
import db from '../db.js'
import { generateAccessToken } from '../jwt.js'
import { collect_events_async } from '../pulse/collector.js'
import { identify_visitor_async, is_trusted_main_origin } from '../pulse/identity.js'
import { get_overview_async, run_daily_rollup_async, run_limited } from '../pulse/stats.js'
import { parse_and_validate_collect_payload, sanitize_extra_json } from '../pulse/validation.js'

function mock_res() {
	return {
		statusCode: 200,
		body: null,
		status(code) {
			this.statusCode = code
			return this
		},
		json(data) {
			this.body = data
			return this
		},
	}
}

describe('pulse/collector、identity、stats 与备份/鉴权契约', () => {
	beforeEach(() => {
		vi.restoreAllMocks()
	})

	it('Neon 备份仅排除 pulse_visit，不误排除其他 Pulse 档案/统计表', () => {
		expect(BACKUP_EXCLUDED_TABLES).toContain('pulse_visit')
		expect(BACKUP_EXCLUDED_TABLES).not.toContain('pulse_site')
		expect(BACKUP_EXCLUDED_TABLES).not.toContain('pulse_visitor')
		expect(BACKUP_EXCLUDED_TABLES).not.toContain('pulse_daily_stat')
	})

	it('采集载荷校验：支持 text/plain，拒绝同批混合域名、超 16KB、超深 extra 与非法 site_key', () => {
		const valid = parse_and_validate_collect_payload(
			JSON.stringify({
				site_key: 'zengjin',
				events: [{ type: 'enter', id: 'pv_12345678', vid: 'v_12345678', domain: 'zengjin.work', path: '/cards' }],
			}),
		)
		expect(valid.siteKey).toBe('zengjin')
		expect(valid.events[0].subApp).toBe('cards')

		expect(() =>
			parse_and_validate_collect_payload({
				site_key: 'zengjin',
				events: [
					{ type: 'enter', id: 'pv_12345678', vid: 'v_12345678', domain: 'zengjin.work' },
					{ type: 'enter', id: 'pv_12345679', vid: 'v_12345678', domain: 'evil.com' },
				],
			}),
		).toThrow(/混传多个域名/)

		expect(() => parse_and_validate_collect_payload('x'.repeat(17 * 1024))).toThrow(/16KB/)
		expect(() => sanitize_extra_json({ a: { b: { c: { d: 1 } } } })).toThrow(/嵌套深度/)
		expect(() =>
			parse_and_validate_collect_payload({
				site_key: 'bad key!',
				events: [{ type: 'enter', id: 'pv_12345678', vid: 'v_12345678', domain: 'zengjin.work' }],
			}),
		).toThrow(/site_key/)
	})

	it('跨站 Origin/Cookie 禁止触发身份认领，主站同源允许', () => {
		expect(is_trusted_main_origin({ headers: { origin: 'https://evil.com' } })).toBe(false)
		expect(is_trusted_main_origin({ headers: {} })).toBe(false)
		expect(is_trusted_main_origin({ headers: { origin: 'https://zengjin.work' } })).toBe(true)
	})

	it('identify 独立幂等且回填严格校验 sid+vid 归属', async () => {
		const queries = []
		vi.spyOn(db, 'query').mockImplementation(async (sql, params) => {
			queries.push({ sql: String(sql), params })
			if (sql.includes('FROM base_user WHERE id')) {
				return { rows: [{ id: 'u_1', username: 'alice', status: 1 }] }
			}
			return { rows: [] }
		})

		const token = generateAccessToken({ userId: 'u_1', username: 'alice' })
		const res = await identify_visitor_async(
			{ headers: { origin: 'https://zengjin.work', authorization: `Bearer ${token}` } },
			{ vid: 'v_12345678', sid: 's_12345678', domain: 'zengjin.work' },
		)
		expect(res.authenticated).toBe(true)
		expect(res.uid).toBe('u_1')
		const updateVisit = queries.find(q => q.sql.includes('UPDATE pulse_visit'))
		expect(updateVisit.sql).toContain('WHERE sid = $3 AND vid = $4 AND domain = $5 AND uid IS NULL')
	})

	it('重复 enter / leave / track 不重复累加 PV 计数，且维护多站点 site_count', async () => {
		const calls = []
		const fakeClient = {
			async query(sql, params) {
				const text = String(sql)
				calls.push({ sql: text, params })
				if (text.includes('ON CONFLICT (id) DO NOTHING')) {
					return { rows: [] } // 模拟重复 visit_id 冲突，实际新增 0 行
				}
				return { rows: [] }
			},
			release() {},
		}
		vi.spyOn(db, 'connect').mockResolvedValue(fakeClient)
		vi.spyOn(db, 'query').mockImplementation(async sql => {
			const text = String(sql)
			if (text.includes('FROM pulse_site WHERE domain')) {
				return { rows: [{ id: 'pulse_site_main', domain: 'zengjin.work', site_key: 'zengjin', status: 'claimed', allowed_origins: [] }] }
			}
			return { rows: [] }
		})

		const res = await collect_events_async(
			{ headers: { 'user-agent': 'Mozilla/5.0 Chrome/130' } },
			{
				site_key: 'zengjin',
				events: [
					{ type: 'enter', id: 'pv_dup12345', vid: 'v_12345678', sid: 's_12345678', domain: 'zengjin.work', path: '/' },
					{ type: 'leave', id: 'pv_dup12345', vid: 'v_12345678', sid: 's_12345678', domain: 'zengjin.work', path: '/', visible_ms: 5000 },
					{ type: 'track', id: 'pv_dup12345', vid: 'v_12345678', sid: 's_12345678', domain: 'zengjin.work', event_name: 'btn_click' },
				],
			},
		)
		expect(res.inserted).toBe(0)
		const visitorInsert = calls.find(c => c.sql.includes('INSERT INTO pulse_visitor'))
		expect(visitorInsert.params[2]).toBe(0) // visit_count 增量必须为 0
		expect(visitorInsert.sql).toContain("profile_json->'sites'") // 多站点去重维护 site_count
	})

	it('总览并发查询控制 <= 2，且 Cron 鉴权与日汇总幂等', async () => {
		let active = 0
		let maxActive = 0
		await run_limited(
			Array.from({ length: 6 }, () => async () => {
				active++
				maxActive = Math.max(maxActive, active)
				await new Promise(r => setTimeout(r, 10))
				active--
			}),
			2,
		)
		expect(maxActive).toBeLessThanOrEqual(2)

		const lockQueries = []
		let lockReleased = false
		const mockLockClient = {
			async query(sql, params) {
				const text = String(sql)
				lockQueries.push({ sql: text, params })
				if (text.includes('pg_try_advisory_lock')) return { rows: [{ locked: true }] }
				return { rows: [] }
			},
			release() {
				lockReleased = true
			},
		}
		vi.spyOn(db, 'connect').mockResolvedValue(mockLockClient)
		vi.spyOn(db, 'query').mockResolvedValue({ rows: [{ pv: 10, count: 1 }], rowCount: 1 })
		const overview = await get_overview_async({})
		expect(overview.kpi).toBeDefined()

		const rollup = await run_daily_rollup_async({ statDate: '2026-12-15', runCleanup: false, runAutoTags: false, trigger: 'cron' })
		expect(rollup.status).toBe('ok')
		expect(rollup.statDate).toBe('2026-12-15')
		expect(rollup.platform).toBeDefined()
		expect(rollup.startedAt).toBeTruthy()
		expect(rollup.finishedAt).toBeTruthy()
		// 锁内 SQL 与审计均走同一 lockClient，且 finally 释放锁并归还连接
		expect(lockQueries.some(q => q.sql.includes('INSERT INTO pulse_daily_stat'))).toBe(true)
		expect(lockQueries.some(q => q.sql.includes('last_rollup_result'))).toBe(true)
		expect(lockQueries.some(q => q.sql.includes('pg_advisory_unlock'))).toBe(true)
		expect(lockReleased).toBe(true)

		// 并发咨询锁未获得时跳过执行，不写审计覆盖，不调用 unlock，正常释放连接
		const failLockQueries = []
		let failLockReleased = false
		vi.spyOn(db, 'connect').mockResolvedValueOnce({
			async query(sql) {
				const text = String(sql)
				failLockQueries.push(text)
				if (text.includes('pg_try_advisory_lock')) return { rows: [{ locked: false }] }
				return { rows: [] }
			},
			release() {
				failLockReleased = true
			},
		})
		const skipped = await run_daily_rollup_async({ statDate: '2026-12-15' })
		expect(skipped.status).toBe('skipped_locked')
		expect(failLockQueries.some(s => s.includes('last_rollup_result'))).toBe(false)
		expect(failLockQueries.some(s => s.includes('pg_advisory_unlock'))).toBe(false)
		expect(failLockReleased).toBe(true)

		// 锁查询返回空结果时严禁误判为获锁
		const emptyLockQueries = []
		let emptyLockReleased = false
		vi.spyOn(db, 'connect').mockResolvedValueOnce({
			async query(sql) {
				const text = String(sql)
				emptyLockQueries.push(text)
				if (text.includes('pg_try_advisory_lock')) return { rows: [] }
				return { rows: [] }
			},
			release() {
				emptyLockReleased = true
			},
		})
		const skippedEmpty = await run_daily_rollup_async({ statDate: '2026-12-15' })
		expect(skippedEmpty.status).toBe('skipped_locked')
		expect(emptyLockQueries.some(s => s.includes('INSERT INTO pulse_daily_stat'))).toBe(false)
		expect(emptyLockQueries.some(s => s.includes('last_rollup_result'))).toBe(false)
		expect(emptyLockReleased).toBe(true)

		// 锁内任务抛出异常时：记录 failed 审计，finally 释放锁与连接（即使 unlock 失败也不掩盖原始异常）
		const errLockQueries = []
		let errLockReleased = false
		vi.spyOn(db, 'connect').mockResolvedValueOnce({
			async query(sql) {
				const text = String(sql)
				errLockQueries.push(text)
				if (text.includes('pg_try_advisory_lock')) return { rows: [{ locked: true }] }
				if (text.includes('INSERT INTO pulse_daily_stat')) throw new Error('boom_rollup')
				if (text.includes('pg_advisory_unlock')) throw new Error('unlock_err')
				return { rows: [] }
			},
			release() {
				errLockReleased = true
			},
		})
		await expect(run_daily_rollup_async({ statDate: '2026-12-15' })).rejects.toThrow('boom_rollup')
		expect(errLockQueries.some(s => s.includes('last_rollup_result'))).toBe(true)
		expect(errLockQueries.some(s => s.includes('pg_advisory_unlock'))).toBe(true)
		expect(errLockReleased).toBe(true)

		const reqCronNoAuth = { method: 'GET', url: '/api/pulse/cron/rollup', headers: {}, query: {} }
		const resCronNoAuth = mock_res()
		await pulseHandler(reqCronNoAuth, resCronNoAuth)
		expect(resCronNoAuth.statusCode).toBe(401)

		// GET Cron 与管理员 POST Cron 在 skipped_locked 时均返回 409，不误报成功
		const prevCronSecret = process.env.CRON_SECRET
		process.env.CRON_SECRET = 'test_cron_secret_123'
		try {
			vi.spyOn(db, 'connect').mockResolvedValueOnce({
				async query(sql) {
					if (String(sql).includes('pg_try_advisory_lock')) return { rows: [{ locked: false }] }
					return { rows: [] }
				},
				release() {},
			})
			const resCronSkipped = mock_res()
			await pulseHandler(
				{
					method: 'GET',
					url: '/api/pulse/cron/rollup',
					headers: { authorization: 'Bearer test_cron_secret_123' },
					query: {},
				},
				resCronSkipped,
			)
			expect(resCronSkipped.statusCode).toBe(409)
			expect(resCronSkipped.body?.status).toBe('skipped_locked')
			expect(resCronSkipped.body?.msg).not.toContain('成功')

			vi.spyOn(db, 'connect').mockResolvedValueOnce({
				async query(sql) {
					if (String(sql).includes('pg_try_advisory_lock')) return { rows: [{ locked: false }] }
					return { rows: [] }
				},
				release() {},
			})
			const adminToken = generateAccessToken({ userId: 'u_admin', username: 'admin' })
			const resAdminSkipped = mock_res()
			await pulseHandler(
				{
					method: 'POST',
					url: '/api/pulse/admin/cron/rollup',
					headers: { authorization: `Bearer ${adminToken}` },
					body: {},
					query: {},
				},
				resAdminSkipped,
			)
			expect(resAdminSkipped.statusCode).toBe(409)
			expect(resAdminSkipped.body?.status).toBe('skipped_locked')
			expect(resAdminSkipped.body?.msg).not.toContain('成功')
		} finally {
			if (prevCronSecret === undefined) delete process.env.CRON_SECRET
			else process.env.CRON_SECRET = prevCronSecret
		}
	})

	it('双平台兼容：Vercel 裸流 text/plain、OPTIONS 预检及同 visit_id 跨平台幂等', async () => {
		const reqOpt = { method: 'OPTIONS', url: '/api/pulse/c', headers: {}, query: {} }
		const resOpt = {
			statusCode: 0,
			status(c) {
				this.statusCode = c
				return this
			},
			end() {
				return this
			},
		}
		await pulseHandler(reqOpt, resOpt)
		expect(resOpt.statusCode).toBe(200)

		const seenIds = new Set()
		const fakeClient = {
			async query(sql, params) {
				const text = String(sql)
				if (text.includes('ON CONFLICT (id) DO NOTHING')) {
					const id = params[0][0]
					if (seenIds.has(id)) return { rows: [] }
					seenIds.add(id)
					return { rows: [{ id }] }
				}
				return { rows: [] }
			},
			release() {},
		}
		vi.spyOn(db, 'connect').mockResolvedValue(fakeClient)
		vi.spyOn(db, 'query').mockImplementation(async sql => {
			if (String(sql).includes('FROM pulse_site WHERE domain')) {
				return { rows: [{ id: 'pulse_site_main', domain: 'zengjin.work', site_key: 'zengjin', status: 'claimed', allowed_origins: [] }] }
			}
			return { rows: [] }
		})

		const rawStream = new EventEmitter()
		rawStream.method = 'POST'
		rawStream.url = '/api/pulse/c'
		rawStream.headers = { 'content-type': 'text/plain', 'user-agent': 'Mozilla/5.0' }
		rawStream.query = {}
		const res1 = mock_res()
		const p1 = pulseHandler(rawStream, res1)
		rawStream.emit(
			'data',
			Buffer.from(JSON.stringify({ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_cross123', vid: 'v_12345678', domain: 'zengjin.work' }] })),
		)
		rawStream.emit('end')
		await p1
		expect(res1.body?.data?.inserted).toBe(1)

		// 另一平台重放相同 visit_id，新增 PV 必须为 0
		const res2 = await collect_events_async(
			{ headers: {} },
			{ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_cross123', vid: 'v_12345678', domain: 'zengjin.work' }] },
		)
		expect(res2.inserted).toBe(0)

		const edgeoneCfg = JSON.parse(await readFile('edgeone.json', 'utf8'))
		const vercelCfg = JSON.parse(await readFile('vercel.json', 'utf8'))
		expect(edgeoneCfg.schedules.some(s => s.path.includes('/pulse/cron'))).toBe(false)
		expect(vercelCfg.crons.filter(c => c.path === '/api/pulse/cron/rollup').length).toBe(1)
	})

	it('请求体边界：OPTIONS 不读流、超 64KB 及时停止、畸形 JSON 返回 400、预解析不重复解析、裸流管理端正常', async () => {
		const adminToken = generateAccessToken({ userId: 'u_admin', username: 'admin' })

		// 1. OPTIONS 预检不注册流监听器
		const optReq = new EventEmitter()
		optReq.method = 'OPTIONS'
		optReq.url = '/api/pulse/c'
		optReq.headers = {}
		const optRes = {
			statusCode: 0,
			status(c) {
				this.statusCode = c
				return this
			},
			end() {
				return this
			},
		}
		await pulseHandler(optReq, optRes)
		expect(optRes.statusCode).toBe(200)
		expect(optReq.listenerCount('data')).toBe(0)

		// 2. 超过 64KB 立即返回 413、pause() 并解绑 data 监听
		const bigStream = new EventEmitter()
		bigStream.method = 'POST'
		bigStream.url = '/api/pulse/c'
		bigStream.headers = { 'content-type': 'text/plain' }
		bigStream.query = {}
		let paused = false
		bigStream.pause = () => {
			paused = true
		}
		const bigRes = mock_res()
		const bigP = pulseHandler(bigStream, bigRes)
		bigStream.emit('data', Buffer.alloc(65 * 1024, 'a'))
		// 后续继续 emit 不应报错或重复处理
		bigStream.emit('data', Buffer.from('extra'))
		bigStream.emit('end')
		await bigP
		expect(bigRes.statusCode).toBe(413)
		expect(paused).toBe(true)
		expect(bigStream.listenerCount('data')).toBe(0)

		// 3. 畸形 JSON 与空请求体在 /api/pulse/c 与管理端裸流中均返回 400
		const badStream = new EventEmitter()
		badStream.method = 'POST'
		badStream.url = '/api/pulse/admin/tags'
		badStream.headers = { authorization: `Bearer ${adminToken}` }
		badStream.query = {}
		const badRes = mock_res()
		const badP = pulseHandler(badStream, badRes)
		badStream.emit('data', Buffer.from('{bad_json'))
		badStream.emit('end')
		await badP
		expect(badRes.statusCode).toBe(400)

		vi.spyOn(db, 'query').mockResolvedValue({ rows: [] })
		const emptyCollect = new EventEmitter()
		emptyCollect.method = 'POST'
		emptyCollect.url = '/api/pulse/c'
		emptyCollect.headers = {}
		emptyCollect.query = {}
		const emptyRes = mock_res()
		const emptyP = pulseHandler(emptyCollect, emptyRes)
		emptyCollect.emit('end')
		await emptyP
		expect(emptyRes.statusCode).toBe(400)

		// 4. EdgeOne 已预解析对象不重复调用 JSON.parse
		const parseSpy = vi.spyOn(JSON, 'parse')
		vi.spyOn(db, 'query').mockResolvedValue({ rows: [{ id: 's_1', domain: 'example.com' }] })
		const preParsedRes = mock_res()
		await pulseHandler(
			{
				method: 'POST',
				url: '/api/pulse/admin/sites',
				headers: { authorization: `Bearer ${adminToken}` },
				body: { domain: 'example.com', alias_name: 'Demo' },
				query: {},
			},
			preParsedRes,
		)
		expect(parseSpy.mock.calls.some(args => String(args[0] || '').includes('example.com'))).toBe(false)
		parseSpy.mockRestore()

		// 5. Vercel 裸流管理端 JSON 字符串正常解析并执行
		vi.spyOn(db, 'query').mockResolvedValueOnce({ rows: [{ id: 'n_1', content: 'hello' }] })
		const rawAdminStream = new EventEmitter()
		rawAdminStream.method = 'POST'
		rawAdminStream.url = '/api/pulse/admin/notes'
		rawAdminStream.headers = { authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' }
		rawAdminStream.query = {}
		const rawAdminRes = mock_res()
		const rawAdminP = pulseHandler(rawAdminStream, rawAdminRes)
		rawAdminStream.emit('data', Buffer.from(JSON.stringify({ target_type: 'ip', target_value: '1.2.3.4', content: 'hello' })))
		rawAdminStream.emit('end')
		await rawAdminP
		expect(rawAdminRes.statusCode).toBe(200)
		expect(rawAdminRes.body?.code).toBe(0)
	})

	it('管理接口严格校验 requireAdmin（无 Token 401，非 admin 403）', async () => {
		const reqNoAuth = { method: 'GET', url: '/api/pulse/admin/sites', headers: {}, query: {} }
		const resNoAuth = mock_res()
		await pulseHandler(reqNoAuth, resNoAuth)
		expect(resNoAuth.statusCode).toBe(401)

		const normalToken = generateAccessToken({ userId: 'u_123', username: 'normal_user' })
		const reqNormal = {
			method: 'GET',
			url: '/api/pulse/admin/sites',
			headers: { authorization: `Bearer ${normalToken}` },
			query: {},
		}
		const resNormal = mock_res()
		await pulseHandler(reqNormal, resNormal)
		expect(resNormal.statusCode).toBe(403)
	})

	it('自动发现与盗站告警：新站采用自定义 site_key，盗站标记 suspected_clone，已拉黑站点静默忽略', async () => {
		const fakeClient = {
			async query(sql) {
				if (String(sql).includes('ON CONFLICT (id) DO NOTHING')) return { rows: [{ id: 'pv_auto1234' }] }
				return { rows: [] }
			},
			release() {},
		}
		vi.spyOn(db, 'connect').mockResolvedValue(fakeClient)

		// 1. 未知外站 19960715.xyz 传未占用 site_key: 'xyz' -> 自动建站并保留 'xyz'
		const insertParamsList = []
		vi.spyOn(db, 'query').mockImplementation(async (sql, params) => {
			const text = String(sql)
			if (text.includes('FROM pulse_site WHERE domain')) return { rows: [] }
			if (text.includes('FROM pulse_site WHERE site_key')) return { rows: [] }
			if (text.includes("WHERE key = 'max_unclaimed_sites'")) return { rows: [{ value: 50 }] }
			if (text.includes("WHERE status = 'unclaimed'")) return { rows: [{ cnt: 0 }] }
			if (text.includes('INSERT INTO pulse_site')) {
				insertParamsList.push(params)
				return { rows: [{ id: params[0], domain: params[1], site_key: params[3], status: 'unclaimed', allowed_origins: [], is_new: true }] }
			}
			return { rows: [] }
		})
		const newSiteRes = await collect_events_async(
			{ headers: {} },
			{ site_key: 'xyz', events: [{ type: 'enter', id: 'pv_newsite1', vid: 'v_12345678', domain: '19960715.xyz', path: '/' }] },
		)
		expect(newSiteRes.inserted).toBe(1)
		expect(insertParamsList[0][3]).toBe('xyz')
		expect(JSON.parse(insertParamsList[0][4]).suspected_clone).toBe(false)

		// 2. 未知盗站 copycat.com 携带主站 site_key: 'zengjin' -> 自动建站、分配独立 site_* key、标记 suspected_clone=true
		const cloneParamsList = []
		vi.spyOn(db, 'query').mockImplementation(async (sql, params) => {
			const text = String(sql)
			if (text.includes('FROM pulse_site WHERE domain')) return { rows: [] }
			if (text.includes('FROM pulse_site WHERE site_key')) return { rows: [{ id: 'pulse_site_main' }] }
			if (text.includes("WHERE key = 'max_unclaimed_sites'")) return { rows: [{ value: 50 }] }
			if (text.includes("WHERE status = 'unclaimed'")) return { rows: [{ cnt: 1 }] }
			if (text.includes('INSERT INTO pulse_site')) {
				cloneParamsList.push(params)
				return { rows: [{ id: params[0], domain: params[1], site_key: params[3], status: 'unclaimed', allowed_origins: [], is_new: true }] }
			}
			return { rows: [] }
		})
		const cloneRes = await collect_events_async(
			{ headers: {} },
			{ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_clone123', vid: 'v_12345678', domain: 'copycat.com', path: '/qrcode' }] },
		)
		expect(cloneRes.inserted).toBe(1)
		expect(cloneParamsList[0][3]).toMatch(/^site_/)
		expect(JSON.parse(cloneParamsList[0][4]).suspected_clone).toBe(true)

		// 3. 已拉黑站点静默忽略，不入库
		vi.spyOn(db, 'query').mockImplementation(async sql => {
			if (String(sql).includes('FROM pulse_site WHERE domain')) {
				return { rows: [{ id: 's_blocked', domain: 'spam.com', site_key: 'spam', status: 'blocked', allowed_origins: [] }] }
			}
			return { rows: [] }
		})
		const blockedRes = await collect_events_async(
			{ headers: {} },
			{ site_key: 'spam', events: [{ type: 'enter', id: 'pv_blocked1', vid: 'v_12345678', domain: 'spam.com' }] },
		)
		expect(blockedRes).toEqual({ accepted: 0, inserted: 0, ignored: true, site_id: null })

		// 4. 局域网 IP 禁止写入生产采集
		await expect(
			collect_events_async(
				{ headers: {} },
				{ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_lan12345', vid: 'v_12345678', domain: '192.168.13.88' }] },
			),
		).rejects.toThrow(/本地或桌面内部域名/)

		// 5. EdgeOne / Vercel 临时预览域名静默忽略，不入库
		const eoPreview = await collect_events_async(
			{ headers: {} },
			{ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_eoprev1', vid: 'v_12345678', domain: 'zengjin-work-dpzkf5gl7vst.screenshot.edgeone.site' }] },
		)
		expect(eoPreview).toEqual({ accepted: 0, inserted: 0, ignored: true, site_id: null })

		const vercelPreview = await collect_events_async(
			{ headers: {} },
			{ site_key: 'zengjin', events: [{ type: 'enter', id: 'pv_vcprev1', vid: 'v_12345678', domain: 'zengjinwork-dul31yzer-zengjin.vercel.app' }] },
		)
		expect(vercelPreview).toEqual({ accepted: 0, inserted: 0, ignored: true, site_id: null })

		// 6. 管理员批量删除访客流水并同步扣减站点/访客/会话计数
		const { delete_visits_admin_async } = await import('../pulse/stats.js')
		const delQueries = []
		vi.spyOn(db, 'connect').mockResolvedValueOnce({
			async query(sql, params) {
				const text = String(sql)
				delQueries.push({ sql: text, params })
				if (text.includes('DELETE FROM pulse_visit')) {
					return { rows: [{ id: 'pv_1', site_id: 's_1', vid: 'v_1', sid: 'sid_1' }] }
				}
				return { rows: [] }
			},
			release() {},
		})
		const delRes = await delete_visits_admin_async(['pv_1', 'pv_1'])
		expect(delRes.deleted).toBe(1)
		expect(delQueries.some(q => q.sql.includes('UPDATE pulse_site SET total_visits'))).toBe(true)
	})

	it('V1.1 强化：多业务事件序列保留、副域名归并主站、时钟漂移钳位、离页不虚增标签命中、CSV 防公式注入', async () => {
		// 1. 客户端时钟漂移钳位
		const parsed = parse_and_validate_collect_payload({
			site_key: 'zengjin',
			events: [
				{
					type: 'enter',
					id: 'pv_clock123',
					vid: 'v_12345678',
					domain: 'zengjin.work',
					title: '怀旧游戏厅',
					created_at: Date.now() + 3600 * 1000 * 24,
				},
			],
		})
		expect(Math.abs(parsed.events[0].createdAt.getTime() - Date.now())).toBeLessThan(10000)
		expect(parsed.events[0].title).toBe('怀旧游戏厅')

		// 2. 同页多条 track 事件完整保留在 extra_json._events，且自有副域 567080.xyz 归并主站不触发疑似镜像
		const insertCalls = []
		const fakeClient = {
			async query(sql, params) {
				const text = String(sql)
				if (text.includes('INSERT INTO pulse_visit')) {
					insertCalls.push(params)
					return { rows: [{ id: params[0][0] }] }
				}
				return { rows: [] }
			},
			release() {},
		}
		vi.spyOn(db, 'connect').mockResolvedValue(fakeClient)
		const dbCalls = []
		vi.spyOn(db, 'query').mockImplementation(async (sql, params) => {
			const text = String(sql)
			dbCalls.push({ sql: text, params })
			if (text.includes('FROM pulse_site WHERE domain')) return { rows: [] }
			if (text.includes("WHERE id = 'pulse_site_main'")) {
				return { rows: [{ id: 'pulse_site_main', domain: 'zengjin.work', site_key: 'zengjin', status: 'claimed', default_sub_app: 'index', allowed_origins: [] }] }
			}
			return { rows: [] }
		})

		const resMulti = await collect_events_async(
			{ headers: { 'user-agent': 'Mozilla/5.0 Chrome/130' } },
			{
				site_key: 'zengjin',
				events: [
					{ type: 'enter', id: 'pv_evseq123', vid: 'v_12345678', domain: '567080.xyz', path: '/', title: '增进工坊' },
					{ type: 'track', id: 'pv_evseq123', vid: 'v_12345678', domain: '567080.xyz', event_name: 'fc_play_start', extra: { gameId: 'g1' } },
					{ type: 'track', id: 'pv_evseq123', vid: 'v_12345678', domain: '567080.xyz', event_name: 'fc_save_cloud', extra: { action: 'upload' } },
				],
			},
		)
		expect(resMulti.inserted).toBe(1)
		expect(resMulti.site_id).toBe('pulse_site_main')
		expect(dbCalls.some(c => c.sql.includes('INSERT INTO pulse_site'))).toBe(false)
		// default_sub_app='index' 生效
		expect(insertCalls[0][4][0]).toBe('index')
		const extraSaved = JSON.parse(insertCalls[0][49][0])
		expect(extraSaved._title).toBe('增进工坊')
		expect(extraSaved._lastEvent).toBe('fc_save_cloud')
		expect(extraSaved._events.map(e => e.name)).toEqual(['fc_play_start', 'fc_save_cloud'])

		// 3. 仅 leave 请求（newPvCount=0）不累加 pulse_tag hit_count
		dbCalls.length = 0
		vi.spyOn(db, 'connect').mockResolvedValueOnce({
			async query() {
				return { rows: [] }
			},
			release() {},
		})
		const resLeaveOnly = await collect_events_async(
			{ headers: {} },
			{
				site_key: 'zengjin',
				events: [{ type: 'leave', id: 'pv_evseq123', vid: 'v_12345678', domain: '567080.xyz', visible_ms: 8000 }],
			},
		)
		expect(resLeaveOnly.inserted).toBe(0)
		expect(dbCalls.some(c => c.sql.includes('UPDATE pulse_tag'))).toBe(false)

		// 4. CSV 导出防公式注入
		const { export_visits_csv_async } = await import('../pulse/stats.js')
		vi.spyOn(db, 'query').mockResolvedValueOnce({
			rows: [
				{
					created_at: '2026-12-28T02:00:00.000Z',
					domain: 'zengjin.work',
					sub_app: 'fc',
					path: '/fc',
					query: '=CMD()',
					title: '+危险标题',
					uid: null,
					username_snapshot: '',
					vid: 'v_1',
					did: 'd_1',
					sid: 's_1',
					ip: '1.2.3.4',
					ip_region: '中国 北京',
					device_type: 'desktop',
					browser: 'Chrome',
					os: 'Windows',
					ref_domain: '',
					visible_ms: 5000,
					active_ms: 4000,
					scroll_pct: 80,
					clicks: 3,
					is_bot: false,
					risk_score: 0,
					last_event: 'fc_play_start',
				},
			],
		})
		const exported = await export_visits_csv_async({})
		expect(exported.count).toBe(1)
		expect(exported.csv.startsWith('\uFEFF')).toBe(true)
		expect(exported.csv).toContain("'=CMD()")
		expect(exported.csv).toContain("'+危险标题")
	})
})
