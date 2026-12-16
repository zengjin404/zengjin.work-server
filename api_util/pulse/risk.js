import db from '#api_util/db.js'

import { T_TAG, T_VISIT, T_VISITOR } from './constants.js'
import { new_pulse_id } from './validation.js'

/** 计算单次访问风险分（0~100） */
export function compute_risk_score({ isBot, botType, ua, headers = {} }) {
	let score = 0
	if (botType === 'headless') score += 45
	else if (botType === 'automation') score += 60
	else if (isBot) score += 25
	if (!ua) score += 20
	if (!headers['accept-language'] && !headers['Accept-Language']) score += 10
	return Math.min(100, score)
}

/**
 * 自动标签规则引擎（仅写入 source='auto'，绝不覆盖或删除 source='manual' 人工标签）
 */
export async function run_auto_tags_async(client = db) {
	const rules = [
		{
			name: 'auto_high_freq',
			tagName: '高频访问',
			color: '#d97706',
			targetType: 'vid',
			evidence: '近7天访问 >= 20 次',
			sql: `SELECT vid AS val FROM ${T_VISIT}
			      WHERE created_at >= NOW() - INTERVAL '7 days' AND is_bot = false
			      GROUP BY vid HAVING COUNT(*) >= 20 LIMIT 200`,
		},
		{
			name: 'auto_multi_site',
			tagName: '多站点访问',
			color: '#2563eb',
			targetType: 'vid',
			evidence: '访问站点数 >= 2',
			sql: `SELECT vid AS val FROM ${T_VISITOR}
			      WHERE site_count >= 2 LIMIT 200`,
		},
		{
			name: 'auto_bot',
			tagName: '爬虫',
			color: '#64748b',
			targetType: 'ip',
			evidence: '命中爬虫 UA 规则',
			sql: `SELECT DISTINCT ip AS val FROM ${T_VISIT}
			      WHERE created_at >= NOW() - INTERVAL '7 days' AND is_bot = true AND ip <> '' LIMIT 200`,
		},
		{
			name: 'auto_abnormal',
			tagName: '异常访问',
			color: '#dc2626',
			targetType: 'ip',
			evidence: '近24小时高风险访问 >= 10 次',
			sql: `SELECT ip AS val FROM ${T_VISIT}
			      WHERE created_at >= NOW() - INTERVAL '1 day' AND risk_score >= 50 AND ip <> ''
			      GROUP BY ip HAVING COUNT(*) >= 10 LIMIT 200`,
		},
	]

	let applied = 0
	for (const rule of rules) {
		const { rows } = await client.query(rule.sql)
		for (const row of rows) {
			if (!row.val) continue
			await client.query(
				`INSERT INTO ${T_TAG}
					(id, target_type, target_value, tag_name, tag_color, source, confidence, rule_name, evidence, last_hit_at)
				 VALUES ($1, $2, $3, $4, $5, 'auto', 0.85, $6, $7, NOW())
				 ON CONFLICT (target_type, target_value, tag_name) DO UPDATE SET
					last_hit_at = CASE WHEN ${T_TAG}.source = 'manual' THEN ${T_TAG}.last_hit_at ELSE NOW() END,
					evidence = CASE WHEN ${T_TAG}.source = 'manual' THEN ${T_TAG}.evidence ELSE EXCLUDED.evidence END,
					updated_at = CASE WHEN ${T_TAG}.source = 'manual' THEN ${T_TAG}.updated_at ELSE NOW() END`,
				[new_pulse_id(), rule.targetType, row.val, rule.tagName, rule.color, rule.name, rule.evidence],
			)
			applied++
		}
	}
	return { applied }
}
