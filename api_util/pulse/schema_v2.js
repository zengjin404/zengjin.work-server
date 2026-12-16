import db from '#api_util/db.js'

import { T_DAILY_STAT, T_DEVICE, T_VISIT, T_VISITOR } from './constants.js'

let initialized = false

/**
 * 访客中心（Pulse）V2 增量结构迁移：
 *   - 补充 pulse_visit(created_at DESC) 及前缀搜索索引
 *   - 为 pulse_daily_stat 补充 browser/os/device/dow_hourly 汇总 JSON 列
 */
export async function ensure_pulse_v2_db_async(client = db) {
	if (initialized && client === db) return

	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_created_at ON ${T_VISIT}(created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pvr_vid_pattern ON ${T_VISITOR}(vid varchar_pattern_ops)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pd_did_pattern ON ${T_DEVICE}(did varchar_pattern_ops)`)

	await client.query(`ALTER TABLE ${T_DAILY_STAT} ADD COLUMN IF NOT EXISTS browser_json JSONB NOT NULL DEFAULT '{}'::jsonb`)
	await client.query(`ALTER TABLE ${T_DAILY_STAT} ADD COLUMN IF NOT EXISTS os_json JSONB NOT NULL DEFAULT '{}'::jsonb`)
	await client.query(`ALTER TABLE ${T_DAILY_STAT} ADD COLUMN IF NOT EXISTS device_json JSONB NOT NULL DEFAULT '{}'::jsonb`)
	await client.query(`ALTER TABLE ${T_DAILY_STAT} ADD COLUMN IF NOT EXISTS dow_hourly_json JSONB NOT NULL DEFAULT '{}'::jsonb`)

	if (client === db) initialized = true
}
