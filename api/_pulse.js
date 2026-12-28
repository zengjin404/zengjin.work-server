import { requireAdmin } from '#api_util/auth_middleware.js'
import base from '#api_util/base.js'
import { is_cron_authorized } from '#api_util/cron_auth.js'
import db from '#api_util/db.js'
import { collect_events_async } from '#api_util/pulse/collector.js'
import { TARGET_TYPES, T_NOTE, T_SETTING, T_TAG } from '#api_util/pulse/constants.js'
import { delete_identity_admin_async, identify_visitor_async, list_identities_admin_async, save_identity_admin_async } from '#api_util/pulse/identity.js'
import { delete_site_admin_async, get_public_site_config_async, list_sites_admin_async, save_site_admin_async } from '#api_util/pulse/site.js'
import {
	analyze_visits_async,
	delete_visits_admin_async,
	export_visits_csv_async,
	get_entity_profile_async,
	get_facets_async,
	get_overview_async,
	query_visits_async,
	run_daily_rollup_async,
	search_entities_async,
} from '#api_util/pulse/stats.js'
import { PulsePayloadError, clamp_int, format_shanghai_time, new_pulse_id, sanitize_text, validate_webhook_url } from '#api_util/pulse/validation.js'

/** 安全读取请求体（兼容 EdgeOne Express 预解析与 Vercel 裸流 text/plain） */
async function read_body_safe_async(req, maxBytes = 64 * 1024) {
	if (req.body !== undefined) return req.body
	if (!req || typeof req.on !== 'function') return undefined
	return await new Promise((resolve, reject) => {
		const chunks = []
		let total = 0
		let settled = false

		const cleanup = () => {
			const off = typeof req.off === 'function' ? req.off.bind(req) : typeof req.removeListener === 'function' ? req.removeListener.bind(req) : null
			if (!off) return
			off('data', on_data)
			off('end', on_end)
			off('error', on_error)
			off('aborted', on_aborted)
		}

		const finish_resolve = val => {
			if (settled) return
			settled = true
			cleanup()
			resolve(val)
		}

		const finish_reject = err => {
			if (settled) return
			settled = true
			cleanup()
			if (typeof req.pause === 'function') req.pause()
			reject(err)
		}

		const on_data = chunk => {
			if (settled) return
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk))
			total += buf.length
			if (total > maxBytes) {
				chunks.length = 0
				finish_reject(new PulsePayloadError('请求体超出限制', 413))
				return
			}
			chunks.push(buf)
		}

		const on_end = () => finish_resolve(Buffer.concat(chunks).toString('utf8'))
		const on_error = err => finish_reject(err)
		const on_aborted = () => finish_reject(new PulsePayloadError('请求已中断', 400))

		req.on('data', on_data)
		req.on('end', on_end)
		req.on('error', on_error)
		req.on('aborted', on_aborted)
	})
}

/** 解析 JSON 请求体对象（兼容 EdgeOne 预解析对象与 Vercel 裸流 JSON 字符串） */
function parse_json_body_object(rawBody, errMsg = '请求体 JSON 格式无效') {
	if (rawBody === undefined || rawBody === null || rawBody === '') return {}
	if (typeof rawBody === 'object') {
		if (Array.isArray(rawBody)) throw new PulsePayloadError(errMsg, 400)
		return rawBody
	}
	if (typeof rawBody === 'string') {
		const trimmed = rawBody.trim()
		if (!trimmed) return {}
		try {
			const parsed = JSON.parse(trimmed)
			if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
				throw new PulsePayloadError(errMsg, 400)
			}
			return parsed
		} catch (err) {
			if (err instanceof PulsePayloadError) throw err
			throw new PulsePayloadError(errMsg, 400)
		}
	}
	throw new PulsePayloadError(errMsg, 400)
}

/** 统一输出日汇总结果（区分 ok / skipped_locked） */
function send_rollup_response(resp, data, successMsg) {
	if (data?.status === 'skipped_locked') {
		return resp.status(409).json({
			code: -1,
			status: 'skipped_locked',
			msg: '已有日汇总任务正在执行，本次跳过',
			data,
		})
	}
	return base.respSuccess({ status: 'ok', msg: successMsg, data })
}

/**
 * 访客中心（Pulse）统一 API 入口
 */
export default async function (req, resp) {
	base.req = req
	base.resp = resp

	const segments = String(req.url || '/')
		.split('?')[0]
		.split('/')
		.filter(Boolean)
	// /api/pulse/<subPath...>
	const subPath = segments.slice(2).join('/')
	const method = String(req.method || 'GET').toLowerCase()
	if (method === 'options') {
		return resp.status(200).end()
	}
	const query = req.query || {}
	const body = method === 'post' || method === 'put' ? await read_body_safe_async(req).catch(err => err) : req.body
	if (body instanceof Error) {
		return resp.status(body.statusCode || 400).json({ code: -1, msg: body.message })
	}

	const routeKey = `${method}:${subPath}`

	const routes = {
		// 公开采集与身份关联
		'post:c': async () => {
			const data = await collect_events_async(req, body)
			return base.respSuccess({ msg: 'ok', data })
		},
		'get:config': async () => {
			const data = await get_public_site_config_async(query.site_key || query.siteKey || '')
			return base.respSuccess({ msg: 'ok', data })
		},
		'post:identify': async () => {
			const payload = parse_json_body_object(body, '请求参数格式无效')
			const data = await identify_visitor_async(req, payload)
			return base.respSuccess({ msg: 'ok', data })
		},
		'get:cron/rollup': async () => {
			if (!is_cron_authorized(req).ok) {
				return resp.status(401).json({ code: -1, msg: '未授权：需要有效 CRON_SECRET' })
			}
			try {
				const data = await run_daily_rollup_async({ statDate: query.date || '', trigger: 'cron' })
				return send_rollup_response(resp, data, '日汇总执行成功')
			} catch {
				return resp.status(500).json({ code: -1, status: 'failed', msg: '日汇总执行失败' })
			}
		},

		// 管理端接口（全部 requireAdmin）
		'get:admin/overview': requireAdmin(async () => {
			const data = await get_overview_async(query)
			return base.respSuccess({ msg: '查询成功', data })
		}),
		'get:admin/facets': requireAdmin(async () => {
			const data = await get_facets_async(query)
			return base.respSuccess({ msg: '查询成功', data })
		}),
		'get:admin/visits': requireAdmin(async () => {
			const data = await query_visits_async(query)
			return base.respSuccess({ msg: '查询成功', data: data.items, total: data.total, page: data.page, size: data.size })
		}),
		'get:admin/visits/export': requireAdmin(async () => {
			const data = await export_visits_csv_async(query)
			return base.respSuccess({ msg: '导出成功', data })
		}),
		'post:admin/visits/analyze': requireAdmin(async () => {
			const data = await analyze_visits_async(parse_json_body_object(body))
			return base.respSuccess({ msg: '分析成功', data })
		}),
		'post:admin/visits/delete': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			const data = await delete_visits_admin_async(b.ids)
			return base.respSuccess({ msg: `已删除 ${data.deleted} 条访问记录`, data })
		}),
		'delete:admin/visits': requireAdmin(async () => {
			const rawIds = body?.ids || (query.ids ? String(query.ids).split(',') : [])
			const data = await delete_visits_admin_async(rawIds)
			return base.respSuccess({ msg: `已删除 ${data.deleted} 条访问记录`, data })
		}),
		'get:admin/search': requireAdmin(async () => {
			const data = await search_entities_async(query.keyword || query.q || '')
			return base.respSuccess({ msg: '搜索成功', data })
		}),
		'get:admin/profile': requireAdmin(async () => {
			const data = await get_entity_profile_async(query.target_type || query.type, query.target_value || query.value, query)
			return base.respSuccess({ msg: '查询成功', data })
		}),

		// 站点治理
		'get:admin/sites': requireAdmin(async () => {
			const data = await list_sites_admin_async(query)
			return base.respSuccess({ msg: '查询成功', data, total: data.length })
		}),
		'post:admin/sites': requireAdmin(async () => {
			const data = await save_site_admin_async(parse_json_body_object(body), false)
			return base.respSuccess({ msg: '新增成功', data })
		}),
		'put:admin/sites': requireAdmin(async () => {
			const data = await save_site_admin_async(parse_json_body_object(body), true)
			return base.respSuccess({ msg: '更新成功', data })
		}),
		'delete:admin/sites': requireAdmin(async () => {
			const purgeVisits = query.purge_visits === '1' || query.purge_visits === 'true' || body?.purge_visits === true
			const data = await delete_site_admin_async(query.id || body?.id, { purgeVisits })
			return base.respSuccess({ msg: '删除成功', data })
		}),

		// 标签与观察名单
		'get:admin/tags': requireAdmin(async () => {
			const { rows } = await db.query(`SELECT * FROM ${T_TAG} ORDER BY is_watch DESC, hit_count DESC, created_at DESC LIMIT 500`)
			const data = rows.map(r => ({
				...r,
				last_hit_at: format_shanghai_time(r.last_hit_at),
				last_notified_at: format_shanghai_time(r.last_notified_at),
				created_at: format_shanghai_time(r.created_at),
			}))
			return base.respSuccess({ msg: '查询成功', data, total: data.length })
		}),
		'post:admin/tags': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			const targetType = sanitize_text(b.target_type, 24)
			const targetValue = sanitize_text(b.target_value, 255)
			const tagName = sanitize_text(b.tag_name, 64)
			if (!targetType || !targetValue || !tagName) throw new PulsePayloadError('缺少必要字段')
			if (!TARGET_TYPES.includes(targetType)) throw new PulsePayloadError(`不支持的对象类型: ${targetType}`)
			const webhookUrl = validate_webhook_url(b.webhook_url || '')
			const { rows } = await db.query(
				`INSERT INTO ${T_TAG}
					(id, target_type, target_value, tag_name, tag_color, is_exclude, is_watch, webhook_url, cooldown_sec, source, remark)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'manual', $10)
				 ON CONFLICT (target_type, target_value, tag_name) DO UPDATE SET
					tag_color = EXCLUDED.tag_color,
					is_exclude = EXCLUDED.is_exclude,
					is_watch = EXCLUDED.is_watch,
					webhook_url = EXCLUDED.webhook_url,
					cooldown_sec = EXCLUDED.cooldown_sec,
					source = 'manual',
					remark = EXCLUDED.remark,
					updated_at = NOW()
				 RETURNING *`,
				[
					new_pulse_id(),
					targetType,
					targetValue,
					tagName,
					sanitize_text(b.tag_color || '#2563eb', 32),
					Boolean(b.is_exclude),
					Boolean(b.is_watch),
					webhookUrl,
					clamp_int(b.cooldown_sec ?? 300, 0, 86400, 300),
					sanitize_text(b.remark || '', 500),
				],
			)
			return base.respSuccess({ msg: '保存成功', data: rows[0] })
		}),
		'put:admin/tags': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			if (!b.id) throw new PulsePayloadError('缺少标签 id')
			const webhookUrl = validate_webhook_url(b.webhook_url || '')
			const { rows } = await db.query(
				`UPDATE ${T_TAG}
				 SET tag_name = COALESCE(NULLIF($2, ''), tag_name),
				     tag_color = COALESCE(NULLIF($3, ''), tag_color),
				     is_exclude = $4,
				     is_watch = $5,
				     webhook_url = $6,
				     cooldown_sec = $7,
				     remark = $8,
				     source = 'manual',
				     updated_at = NOW()
				 WHERE id = $1
				 RETURNING *`,
				[
					b.id,
					sanitize_text(b.tag_name || '', 64),
					sanitize_text(b.tag_color || '', 32),
					Boolean(b.is_exclude),
					Boolean(b.is_watch),
					webhookUrl,
					clamp_int(b.cooldown_sec ?? 300, 0, 86400, 300),
					sanitize_text(b.remark || '', 500),
				],
			)
			return base.respSuccess({ msg: '更新成功', data: rows[0] || null })
		}),
		'delete:admin/tags': requireAdmin(async () => {
			const id = sanitize_text(query.id || body?.id, 32)
			if (!id) throw new PulsePayloadError('缺少标签 id')
			await db.query(`DELETE FROM ${T_TAG} WHERE id = $1`, [id])
			return base.respSuccess({ msg: '删除成功' })
		}),

		// 调查备注
		'get:admin/notes': requireAdmin(async () => {
			const { rows } = await db.query(`SELECT * FROM ${T_NOTE} WHERE target_type = $1 AND target_value = $2 ORDER BY created_at DESC LIMIT 100`, [
				sanitize_text(query.target_type, 24),
				sanitize_text(query.target_value, 255),
			])
			return base.respSuccess({ msg: '查询成功', data: rows.map(r => ({ ...r, created_at: format_shanghai_time(r.created_at) })) })
		}),
		'post:admin/notes': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			const content = sanitize_text(b.content, 2000)
			if (!b.target_type || !b.target_value || !content) throw new PulsePayloadError('缺少备注内容')
			const { rows } = await db.query(
				`INSERT INTO ${T_NOTE} (id, target_type, target_value, content, created_by)
				 VALUES ($1, $2, $3, $4, $5) RETURNING *`,
				[new_pulse_id(), sanitize_text(b.target_type, 24), sanitize_text(b.target_value, 255), content, req.user?.username || 'admin'],
			)
			return base.respSuccess({ msg: '添加成功', data: rows[0] })
		}),
		'put:admin/notes': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			const content = sanitize_text(b.content, 2000)
			if (!b.id || !content) throw new PulsePayloadError('缺少备注 id 或内容')
			const { rows } = await db.query(`UPDATE ${T_NOTE} SET content = $2, updated_at = NOW() WHERE id = $1 RETURNING *`, [b.id, content])
			return base.respSuccess({ msg: '更新成功', data: rows[0] || null })
		}),
		'delete:admin/notes': requireAdmin(async () => {
			const id = sanitize_text(query.id || body?.id, 32)
			if (!id) throw new PulsePayloadError('缺少备注 id')
			await db.query(`DELETE FROM ${T_NOTE} WHERE id = $1`, [id])
			return base.respSuccess({ msg: '删除成功' })
		}),

		// 身份关联管理
		'get:admin/identities': requireAdmin(async () => {
			const data = await list_identities_admin_async(query)
			return base.respSuccess({ msg: '查询成功', data })
		}),
		'post:admin/identities': requireAdmin(async () => {
			const data = await save_identity_admin_async(parse_json_body_object(body))
			return base.respSuccess({ msg: '操作成功', data })
		}),
		'delete:admin/identities': requireAdmin(async () => {
			await delete_identity_admin_async(query.id || body?.id)
			return base.respSuccess({ msg: '删除成功' })
		}),

		// 手动触发汇总与系统设置
		'post:admin/cron/rollup': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			try {
				const data = await run_daily_rollup_async({
					statDate: b.stat_date || '',
					runCleanup: b.run_cleanup !== false,
					runAutoTags: b.run_auto_tags !== false,
					trigger: 'admin_manual',
				})
				return send_rollup_response(resp, data, '汇总完成')
			} catch {
				return resp.status(500).json({ code: -1, status: 'failed', msg: '日汇总执行失败' })
			}
		}),
		'get:admin/settings': requireAdmin(async () => {
			const { rows } = await db.query(`SELECT key, value FROM ${T_SETTING}`)
			const data = Object.fromEntries(rows.map(r => [r.key, r.value]))
			return base.respSuccess({ msg: '查询成功', data })
		}),
		'post:admin/settings': requireAdmin(async () => {
			const b = parse_json_body_object(body)
			const updates = {}
			if (b.visit_retention_days !== undefined) {
				updates.visit_retention_days = clamp_int(b.visit_retention_days, 7, 3650, 180)
			}
			if (b.max_unclaimed_sites !== undefined) {
				updates.max_unclaimed_sites = clamp_int(b.max_unclaimed_sites, 1, 500, 50)
			}
			if (b.default_webhook_url !== undefined) {
				updates.default_webhook_url = validate_webhook_url(b.default_webhook_url || '')
			}
			for (const [k, val] of Object.entries(updates)) {
				await db.query(
					`INSERT INTO ${T_SETTING} (key, value, updated_at)
					 VALUES ($1, $2::jsonb, NOW())
					 ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
					[k, JSON.stringify(val)],
				)
			}
			return base.respSuccess({ msg: '设置已保存', data: updates })
		}),
	}

	try {
		if (routes[routeKey]) {
			return await routes[routeKey]()
		}
		return base.respFailure({ msg: '接口不存在' })
	} catch (error) {
		if (error instanceof PulsePayloadError) {
			const status = error.statusCode >= 400 && error.statusCode < 600 ? error.statusCode : 400
			return resp.status(status).json({
				code: -1,
				msg: error.message,
			})
		}
		console.error('[Pulse API Error]', routeKey, error?.code || '', error?.message || error)
		return base.respFailure({ msg: '服务暂不可用' })
	}
}
