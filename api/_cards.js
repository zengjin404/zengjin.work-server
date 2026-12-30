import qiniu from 'qiniu'

import storageProvider from '#api_util/_storage_provider.js'
import { requireAdmin, requireAuth, verifyAuth } from '#api_util/auth_middleware.js'
import base from '#api_util/base.js'
import { resolve_cards_content_gaps_async } from '#api_util/cards_gap.js'
import { generate_card_narrations_async, synthesize_zh_prompt_buffer_async } from '#api_util/cards_narration.js'
import {
	CardsPayloadError,
	PLAY_MODES,
	sanitize_assets,
	sanitize_category_payload,
	sanitize_cognition_settings,
	sanitize_event_payload,
	sanitize_favorite_payload,
	sanitize_int,
	sanitize_item_payload,
	sanitize_play_payload,
	sanitize_progress_payload,
	sanitize_subgroup_payload,
	sanitize_text,
} from '#api_util/cards_schema.js'
import { seed_animal_assets, seed_categories, seed_items } from '#api_util/cards_seed.js'
import { ODD_CATEGORY_SEED_CONFIG, ODD_EXCLUDED_CARD_SEED_IDS, ODD_SUBGROUP_SEED } from '#api_util/cards_subgroup_seed.js'
import db from '#api_util/db.js'

/**
 * 图卡乐园 (cards) 全栈接口
 *
 * 设计要点：
 *   1. 内容读取公开、进度/收藏/对局需要登录；管理接口一律 requireAdmin。
 *   2. 内容版本 (cards_content_version) 是本地缓存是否刷新的唯一依据，
 *      任何管理端写操作都会自增版本。
 *   3. 用户进度以 card_id 为业务主键，SQL 层用 LEAST / GREATEST 做幂等合并，
 *      重复同步不会把记录改成更晚的首次探索或更早的最近探索。
 *   4. 匿名统计只做按天聚合，不保存 IP、UA、儿童身份信息；IP 仅用于内存限频。
 *   5. 时间列统一使用无时区 TIMESTAMP + 北京时间字面值，与 dphxb / seal / jndv 一致。
 */

const T_CATEGORY = 'cards_category'
const T_SUBGROUP = 'cards_subgroup'
const T_ITEM = 'cards_item'
const T_ASSET = 'cards_asset'
const T_PROGRESS = 'cards_user_progress'
const T_PLAY = 'cards_play_record'
const T_STATS = 'cards_stats_daily'
const T_VERSION = 'cards_content_version'
const T_SETTING = 'cards_user_setting'

const NOW_SQL = `(now() AT TIME ZONE 'Asia/Shanghai')`
const TODAY_SQL = `(now() AT TIME ZONE 'Asia/Shanghai')::date`

// 限频内存滑窗（serverless 实例内生效，作为防脚本重放的第一道闸）
const rateMap = new Map()
const RATE_WINDOW_SECONDS = 60
const PROGRESS_MAX_PER_MINUTE = 60
const PLAY_MAX_PER_MINUTE = 15
const PLAY_MAX_IP_PER_MINUTE = 20
const STATS_MAX_IP_PER_MINUTE = 30

let dbInitialized = false

function get_req_ip(req) {
	const forwarded = req?.headers?.['x-forwarded-for']
	if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim()
	return req?.socket?.remoteAddress || req?.ip || 'unknown'
}

function check_rate_limit(scope, key, max) {
	const now = Date.now()
	const mapKey = `${scope}:${key}`
	if (rateMap.size > 5000) {
		for (const [k, item] of rateMap.entries()) {
			if (now - item.time > 10 * 60 * 1000) rateMap.delete(k)
		}
	}
	const record = rateMap.get(mapKey)
	if (!record || now - record.startTime > RATE_WINDOW_SECONDS * 1000) {
		rateMap.set(mapKey, { startTime: now, time: now, count: 1 })
		return true
	}
	record.time = now
	if (record.count >= max) return false
	record.count++
	return true
}

/** 建表 / 索引 / 种子（幂等，模块级只执行一次） */
export async function ensure_dbInitialized_async() {
	if (dbInitialized) return

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_CATEGORY} (
			id             VARCHAR(20) PRIMARY KEY,
			name           VARCHAR(50) NOT NULL,
			parent_id      VARCHAR(20) DEFAULT '',
			description    VARCHAR(255) DEFAULT '',
			icon           VARCHAR(100) DEFAULT '',
			theme_color    VARCHAR(20) DEFAULT '',
			sort_order     INT DEFAULT 0,
			is_enabled     BOOLEAN NOT NULL DEFAULT true,
			publish_status SMALLINT NOT NULL DEFAULT 0,
			createtime     TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updatetime     TIMESTAMP
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_category_sort ON ${T_CATEGORY} (publish_status, is_enabled, sort_order)`)
	await db.query(`ALTER TABLE ${T_CATEGORY} ADD COLUMN IF NOT EXISTS odd_participating BOOLEAN NOT NULL DEFAULT false`)
	await db.query(`ALTER TABLE ${T_CATEGORY} ADD COLUMN IF NOT EXISTS odd_allow_ungrouped BOOLEAN NOT NULL DEFAULT true`)
	await db.query(`ALTER TABLE ${T_CATEGORY} ADD COLUMN IF NOT EXISTS odd_default_question VARCHAR(100) DEFAULT ''`)
	await db.query(`ALTER TABLE ${T_CATEGORY} ADD COLUMN IF NOT EXISTS prompt_audio_url VARCHAR(500) DEFAULT ''`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_SUBGROUP} (
			id               VARCHAR(30) PRIMARY KEY,
			category_id      VARCHAR(20) NOT NULL,
			name             VARCHAR(40) NOT NULL,
			question         VARCHAR(100) NOT NULL DEFAULT '',
			prompt_audio_url VARCHAR(500) DEFAULT '',
			sort_order       INT DEFAULT 0,
			is_enabled       BOOLEAN NOT NULL DEFAULT true,
			createtime       TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updatetime       TIMESTAMP
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_subgroup_cat ON ${T_SUBGROUP} (category_id, sort_order)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_ITEM} (
			id             VARCHAR(20) PRIMARY KEY,
			category_id    VARCHAR(20) NOT NULL,
			label          VARCHAR(50) NOT NULL,
			pinyin         VARCHAR(100) DEFAULT '',
			en_label       VARCHAR(100) DEFAULT '',
			description    VARCHAR(255) DEFAULT '',
			knowledge      VARCHAR(500) DEFAULT '',
			play_modes     VARCHAR(120) NOT NULL DEFAULT 'recognize,connect,memory',
			excluded_games VARCHAR(120) DEFAULT '',
			sort_order     INT DEFAULT 0,
			is_enabled     BOOLEAN NOT NULL DEFAULT true,
			publish_status SMALLINT NOT NULL DEFAULT 0,
			createtime     TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updatetime     TIMESTAMP
		);
	`)
	await db.query(`ALTER TABLE ${T_ITEM} ADD COLUMN IF NOT EXISTS excluded_games VARCHAR(120) DEFAULT ''`)
	await db.query(`ALTER TABLE ${T_ITEM} ADD COLUMN IF NOT EXISTS subgroup_id VARCHAR(30) DEFAULT ''`)
	await db.query(`ALTER TABLE ${T_ITEM} ALTER COLUMN play_modes TYPE VARCHAR(120)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_item_subgroup ON ${T_ITEM} (category_id, subgroup_id)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_item_category ON ${T_ITEM} (category_id, sort_order)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_item_publish ON ${T_ITEM} (publish_status, is_enabled)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_ASSET} (
			id          VARCHAR(20) PRIMARY KEY,
			card_id     VARCHAR(20) NOT NULL,
			asset_type  VARCHAR(20) NOT NULL,
			asset_url   VARCHAR(500) NOT NULL,
			mime_type   VARCHAR(100) DEFAULT '',
			sort_order  INT DEFAULT 0,
			is_primary  BOOLEAN NOT NULL DEFAULT false,
			is_enabled  BOOLEAN NOT NULL DEFAULT true,
			is_random   BOOLEAN NOT NULL DEFAULT true,
			metadata    JSONB NOT NULL DEFAULT '{}'::jsonb,
			createtime  TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`ALTER TABLE ${T_ASSET} ADD COLUMN IF NOT EXISTS is_primary BOOLEAN NOT NULL DEFAULT false`)
	await db.query(`ALTER TABLE ${T_ASSET} ADD COLUMN IF NOT EXISTS is_enabled BOOLEAN NOT NULL DEFAULT true`)
	await db.query(`ALTER TABLE ${T_ASSET} ADD COLUMN IF NOT EXISTS is_random BOOLEAN NOT NULL DEFAULT true`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_asset_card ON ${T_ASSET} (card_id, asset_type, sort_order)`)
	await db.query(`
		UPDATE ${T_ASSET} a SET is_primary = false
		WHERE a.is_primary = true
		  AND EXISTS (
			SELECT 1 FROM ${T_ASSET} b
			WHERE b.card_id = a.card_id AND b.is_primary = true
			  AND (b.sort_order, b.id) < (a.sort_order, a.id)
		  )
	`)
	await db.query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_cards_asset_primary ON ${T_ASSET} (card_id) WHERE is_primary`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_PROGRESS} (
			id               VARCHAR(20) PRIMARY KEY,
			user_id          VARCHAR(40) NOT NULL,
			card_id          VARCHAR(20) NOT NULL,
			explored_at      TIMESTAMP,
			last_explored_at TIMESTAMP,
			favorite_at      TIMESTAMP,
			createtime       TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updatetime       TIMESTAMP
		);
	`)
	// 进度表从 card_key 迁移到 card_id：先加列并回填，确认无未映射行后才删除旧列。
	// 任何一步无法安全完成时保留 card_key 列，宁可留下可恢复的数据，也不做不可逆删除。
	await db.query(`ALTER TABLE ${T_PROGRESS} ADD COLUMN IF NOT EXISTS card_id VARCHAR(20)`)
	await db.query(`
		DO $$
		BEGIN
			IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = '${T_ITEM}' AND column_name = 'card_key')
			   AND EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = '${T_PROGRESS}' AND column_name = 'card_key') THEN
				UPDATE ${T_PROGRESS} p
				SET card_id = i.id
				FROM ${T_ITEM} i
				WHERE p.card_id IS NULL AND p.card_key IS NOT NULL AND p.card_key = i.card_key;
			END IF;
		END $$;
	`)

	const unmappedRes = await db.query(`SELECT COUNT(*)::int AS total FROM ${T_PROGRESS} WHERE card_id IS NULL`)
	const unmappedCount = Number(unmappedRes.rows?.[0]?.total) || 0
	if (unmappedCount > 0) {
		console.warn(`[cards] 有 ${unmappedCount} 条旧进度无法回填 card_id，已保留 card_key 列供人工核对`)
	}

	await db.query(`DROP INDEX IF EXISTS idx_cards_progress_user_card`)
	await db.query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_cards_progress_user_card ON ${T_PROGRESS} (user_id, card_id)`)
	await db.query(`
		DO $$
		BEGIN
			IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = '${T_PROGRESS}' AND column_name = 'card_key') THEN
				IF NOT EXISTS (SELECT 1 FROM ${T_PROGRESS} WHERE card_id IS NULL) THEN
					ALTER TABLE ${T_PROGRESS} DROP COLUMN IF EXISTS card_key;
				ELSE
					-- 保留旧列供人工核对时，新进度写入只带 card_id，必须解除旧列的非空约束
					ALTER TABLE ${T_PROGRESS} ALTER COLUMN card_key DROP NOT NULL;
				END IF;
			END IF;
		END $$;
	`)
	await db.query(`
		DO $$
		BEGIN
			IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = '${T_PROGRESS}' AND column_name = 'card_key') THEN
				DROP INDEX IF EXISTS idx_cards_item_key;
				ALTER TABLE ${T_ITEM} DROP COLUMN IF EXISTS card_key;
			ELSIF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = '${T_ITEM}' AND column_name = 'card_key') THEN
				-- 旧列仍在（进度未全部回填）：允许新卡片不写 card_key，避免阻断新增 / 种子
				ALTER TABLE ${T_ITEM} ALTER COLUMN card_key DROP NOT NULL;
			END IF;
		END $$;
	`)
	// 分类 code 不再被进度引用，可直接清退
	await db.query(`DROP INDEX IF EXISTS idx_cards_category_code`)
	await db.query(`ALTER TABLE ${T_CATEGORY} DROP COLUMN IF EXISTS code`)

	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_progress_user_time ON ${T_PROGRESS} (user_id, last_explored_at DESC)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_PLAY} (
			id              VARCHAR(20) PRIMARY KEY,
			request_id      VARCHAR(64) NOT NULL,
			user_id         VARCHAR(40),
			play_mode       VARCHAR(20) NOT NULL,
			category_id     VARCHAR(20) DEFAULT '',
			difficulty      VARCHAR(20) DEFAULT '',
			total_pairs     INT NOT NULL DEFAULT 0,
			completed_pairs INT NOT NULL DEFAULT 0,
			duration        INT NOT NULL DEFAULT 0,
			result          VARCHAR(20) NOT NULL DEFAULT 'completed',
			createtime      TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await db.query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_cards_play_request ON ${T_PLAY} (request_id)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_play_user ON ${T_PLAY} (user_id, createtime DESC)`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_play_mode ON ${T_PLAY} (play_mode, createtime DESC)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_STATS} (
			stat_date  DATE NOT NULL,
			event_type VARCHAR(30) NOT NULL,
			object_id  VARCHAR(60) NOT NULL DEFAULT '',
			count      INT NOT NULL DEFAULT 0,
			updatetime TIMESTAMP,
			PRIMARY KEY (stat_date, event_type, object_id)
		);
	`)
	await db.query(`CREATE INDEX IF NOT EXISTS idx_cards_stats_type ON ${T_STATS} (event_type, stat_date DESC)`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_SETTING} (
			user_id    VARCHAR(40) PRIMARY KEY,
			settings   JSONB NOT NULL DEFAULT '{}'::jsonb,
			createtime TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			updatetime TIMESTAMP
		);
	`)

	await db.query(`
		CREATE TABLE IF NOT EXISTS ${T_VERSION} (
			id               VARCHAR(20) PRIMARY KEY,
			version          BIGINT NOT NULL DEFAULT 1,
			category_version BIGINT NOT NULL DEFAULT 1,
			item_version     BIGINT NOT NULL DEFAULT 1,
			asset_version    BIGINT NOT NULL DEFAULT 1,
			seed_version     INT NOT NULL DEFAULT 0,
			updatetime       TIMESTAMP
		);
	`)
	await db.query(`ALTER TABLE ${T_VERSION} ADD COLUMN IF NOT EXISTS seed_version INT NOT NULL DEFAULT 0`)
	await db.query(
		`INSERT INTO ${T_VERSION} (id, version, category_version, item_version, asset_version, seed_version) VALUES ('cards', 1, 1, 1, 1, 0) ON CONFLICT (id) DO NOTHING`,
	)

	// 种子只执行一次（seed_version 标记）：
	//   - 中途失败时 seed_version 仍为 0，下次请求继续用 ON CONFLICT DO NOTHING 自愈；
	//   - 完成后管理员删掉的分类 / 卡片不会被「数量不足」逻辑自动复活。
	const seedRes = await db.query(`SELECT seed_version FROM ${T_VERSION} WHERE id = 'cards'`)
	const seedVersion = Number(seedRes.rows?.[0]?.seed_version) || 0
	if (seedVersion < 1) {
		for (const category of seed_categories) {
			await db.query(
				`INSERT INTO ${T_CATEGORY}
						(id, name, parent_id, description, icon, theme_color, sort_order, is_enabled, publish_status, createtime)
					 VALUES ($1, $2, '', $3, $4, $5, $6, true, 1, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[category.id, category.name, category.description, category.icon, category.theme_color, category.sort_order],
			)
		}

		for (const item of seed_items) {
			await db.query(
				`INSERT INTO ${T_ITEM}
						(id, category_id, label, pinyin, en_label, description, knowledge,
						 play_modes, sort_order, is_enabled, publish_status, createtime)
					 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, 1, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[item.id, item.category_id, item.label, item.pinyin, item.en_label, item.description, item.knowledge, item.play_modes, item.sort_order],
			)
		}

		for (const asset of seed_animal_assets) {
			await db.query(
				`INSERT INTO ${T_ASSET}
						(id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
					 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[
					asset.id,
					asset.card_id,
					asset.asset_type,
					asset.asset_url,
					asset.mime_type,
					asset.sort_order,
					asset.is_primary,
					asset.is_enabled !== false,
					asset.is_random !== false,
					JSON.stringify(asset.metadata || {}),
				],
			)
		}

		await db.query(`UPDATE ${T_VERSION} SET seed_version = 3, updatetime = ${NOW_SQL} WHERE id = 'cards'`)
	} else if (seedVersion < 2) {
		for (const item of seed_items) {
			await db.query(
				`INSERT INTO ${T_ITEM}
						(id, category_id, label, pinyin, en_label, description, knowledge,
						 play_modes, sort_order, is_enabled, publish_status, createtime)
					 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, 1, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[item.id, item.category_id, item.label, item.pinyin, item.en_label, item.description, item.knowledge, item.play_modes, item.sort_order],
			)
		}

		for (const asset of seed_animal_assets) {
			await db.query(
				`INSERT INTO ${T_ASSET}
						(id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
					 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[
					asset.id,
					asset.card_id,
					asset.asset_type,
					asset.asset_url,
					asset.mime_type,
					asset.sort_order,
					asset.is_primary,
					asset.is_enabled !== false,
					asset.is_random !== false,
					JSON.stringify(asset.metadata || {}),
				],
			)
		}

		await db.query(
			`UPDATE ${T_VERSION} SET seed_version = 3, version = version + 1, item_version = item_version + 1, asset_version = asset_version + 1, updatetime = ${NOW_SQL} WHERE id = 'cards'`,
		)
		await resolve_content_gaps_after_change_async(['6d3t61fuevti'], 'animal_expansion')
	} else if (seedVersion < 3) {
		// 初始化阶段 3 (CARDS-ANIMALS-EXPANSION-03 闭环)：独立幂等补齐 88 条录制语音资产
		const narrationAssets = seed_animal_assets.filter(a => a.asset_type === 'narration')
		for (const asset of narrationAssets) {
			await db.query(
				`INSERT INTO ${T_ASSET}
						(id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
					 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, ${NOW_SQL})
					 ON CONFLICT DO NOTHING`,
				[
					asset.id,
					asset.card_id,
					asset.asset_type,
					asset.asset_url,
					asset.mime_type,
					asset.sort_order,
					asset.is_primary,
					asset.is_enabled !== false,
					asset.is_random !== false,
					JSON.stringify(asset.metadata || {}),
				],
			)
		}

		await db.query(
			`UPDATE ${T_VERSION} SET seed_version = 3, version = version + 1, asset_version = asset_version + 1, updatetime = ${NOW_SQL} WHERE id = 'cards'`,
		)
	}

	const afterV3 = await db.query(`SELECT seed_version FROM ${T_VERSION} WHERE id = 'cards'`)
	const currentSeedVersion = Number(afterV3.rows?.[0]?.seed_version) || 0
	if (currentSeedVersion < 4) {
		// 初始化阶段 4：迁移「挑一挑」语义子组、分类参与配置与卡片归属（幂等）
		for (const cfg of ODD_CATEGORY_SEED_CONFIG) {
			await db.query(
				`UPDATE ${T_CATEGORY}
				 SET odd_participating = $2,
				     odd_allow_ungrouped = $3,
				     odd_default_question = CASE WHEN COALESCE(odd_default_question, '') = '' THEN $4 ELSE odd_default_question END,
				     prompt_audio_url = CASE WHEN COALESCE(prompt_audio_url, '') = '' THEN $5 ELSE prompt_audio_url END
				 WHERE id = $1`,
				[cfg.id, cfg.odd_participating, cfg.odd_allow_ungrouped, cfg.odd_default_question, cfg.prompt_audio_url],
			)
		}
		for (const sg of ODD_SUBGROUP_SEED) {
			await db.query(
				`INSERT INTO ${T_SUBGROUP} (id, category_id, name, question, prompt_audio_url, sort_order, is_enabled, createtime)
				 VALUES ($1, $2, $3, $4, $5, $6, true, ${NOW_SQL})
				 ON CONFLICT (id) DO NOTHING`,
				[sg.id, sg.category_id, sg.name, sg.question, sg.prompt_audio_url, sg.sort_order],
			)
			if (sg.cardIds?.length) {
				await db.query(
					`UPDATE ${T_ITEM} SET subgroup_id = $1
					 WHERE id = ANY($2) AND category_id = $3 AND COALESCE(subgroup_id, '') = ''`,
					[sg.id, sg.cardIds, sg.category_id],
				)
			}
		}
		if (ODD_EXCLUDED_CARD_SEED_IDS.length) {
			await db.query(
				`UPDATE ${T_ITEM} SET excluded_games = 'odd_one_out'
				 WHERE id = ANY($1) AND COALESCE(excluded_games, '') = ''`,
				[ODD_EXCLUDED_CARD_SEED_IDS],
			)
		}
		await db.query(
			`UPDATE ${T_VERSION}
			 SET seed_version = 4, version = version + 1, category_version = category_version + 1, item_version = item_version + 1, updatetime = ${NOW_SQL}
			 WHERE id = 'cards'`,
		)
	}

	dbInitialized = true
}

/** 读取当前内容版本 */
async function read_version_async() {
	const { rows } = await db.query(`SELECT version, category_version, item_version, asset_version FROM ${T_VERSION} WHERE id = 'cards'`)
	return rows?.[0] || { version: 1, category_version: 1, item_version: 1, asset_version: 1 }
}

/** 内容变更后自增版本（可一次标记多个维度，例如卡片 + 素材） */
async function bump_version_async(kind = 'item') {
	const kinds = Array.isArray(kind) ? kind : [kind]
	const columns = [...new Set(kinds.map(item => (item === 'category' ? 'category_version' : item === 'asset' ? 'asset_version' : 'item_version')))]
	const increments = columns.map(column => `${column} = ${column} + 1`).join(', ')
	await db.query(`UPDATE ${T_VERSION} SET version = version + 1, ${increments}, updatetime = ${NOW_SQL} WHERE id = 'cards'`)
}

/**
 * 内容变化后触发缺口自动消警
 *
 * 内容保存已经成功，检查失败不能回滚或误报；失败只记录日志，通知保持原状态，等待下次检查。
 */
async function resolve_content_gaps_after_change_async(categoryIds, reason) {
	try {
		await resolve_cards_content_gaps_async({ categoryIds: categoryIds.filter(Boolean), reason })
	} catch (error) {
		console.error(`[cards] 内容缺口自动检查失败 (${reason}):`, error.message)
	}
}

/** 读取某用户的全部进度 */
async function read_progress_async(userId) {
	const { rows } = await db.query(
		`SELECT card_id, explored_at, last_explored_at, favorite_at
		 FROM ${T_PROGRESS}
		 WHERE user_id = $1 AND card_id IS NOT NULL
		 ORDER BY last_explored_at DESC NULLS LAST, createtime DESC`,
		[userId],
	)
	return base.formatDbRows(rows || []).map(row => ({
		cardId: row.card_id,
		cardKey: row.card_id,
		exploredAt: row.explored_at || '',
		lastExploredAt: row.last_explored_at || '',
		favoriteAt: row.favorite_at || '',
	}))
}

/** 读取某用户的玩法通关统计（用于成长与成就） */
async function read_play_stats_async(userId) {
	const stats = { connect: 0, memory: 0, listen: 0, odd_one_out: 0, missing: 0 }
	if (!userId) return stats
	const { rows } = await db.query(
		`SELECT play_mode, COUNT(*)::int AS count
		 FROM ${T_PLAY}
		 WHERE user_id = $1 AND result = 'completed'
		 GROUP BY play_mode`,
		[userId],
	)
	for (const row of rows || []) {
		if (row.play_mode in stats) {
			stats[row.play_mode] = Number(row.count) || 0
		}
	}
	return stats
}

/** 分页参数（管理端表格） */
function read_page(query = {}) {
	const page = Math.max(1, sanitize_int(query.page ?? query.current, { min: 1, max: 100000, fallback: 1, field: '页码' }))
	const size = Math.min(100, Math.max(1, sanitize_int(query.size ?? query.pageSize, { min: 1, max: 100, fallback: 20, field: '每页条数' })))
	return { page, size, offset: (page - 1) * size }
}

const routes = {}

/* ==========================================================================
 * 公开内容接口
 * ========================================================================== */

// GET /api/cards/content/bootstrap
routes['get:cards_content:bootstrap'] = async ({ query }) => {
	const versionInfo = await read_version_async()
	const version = Number(versionInfo.version) || 1
	if (query.version && Number(query.version) === version) {
		return base.respSuccess({ msg: '内容已是最新', data: { version, unchanged: true } })
	}

	const [categoryRes, subgroupRes, itemRes, assetRes] = await Promise.all([
		db.query(
			`SELECT c.id, c.name, c.parent_id, c.description, c.icon, c.theme_color, c.sort_order,
			        COALESCE(c.odd_participating, false) AS odd_participating,
			        COALESCE(c.odd_allow_ungrouped, true) AS odd_allow_ungrouped,
			        COALESCE(c.odd_default_question, '') AS odd_default_question,
			        COALESCE(c.prompt_audio_url, '') AS prompt_audio_url,
			        (SELECT COUNT(*) FROM ${T_ITEM} i
			          WHERE i.category_id = c.id AND i.is_enabled = true) AS item_count
			 FROM ${T_CATEGORY} c
			 WHERE c.is_enabled = true
			 ORDER BY c.sort_order ASC, c.createtime ASC`,
		),
		db.query(
			`SELECT sg.id, sg.category_id, sg.name, sg.question,
			        COALESCE(sg.prompt_audio_url, '') AS prompt_audio_url, sg.sort_order
			 FROM ${T_SUBGROUP} sg
			 JOIN ${T_CATEGORY} c ON c.id = sg.category_id
			 WHERE sg.is_enabled = true AND c.is_enabled = true
			 ORDER BY sg.sort_order ASC, sg.createtime ASC`,
		),
		db.query(
			`SELECT i.id, i.category_id, COALESCE(i.subgroup_id, '') AS subgroup_id, i.label, i.pinyin, i.en_label,
			        i.description, i.knowledge, i.play_modes,
			        COALESCE(i.excluded_games, '') AS excluded_games, i.sort_order
			 FROM ${T_ITEM} i
			 JOIN ${T_CATEGORY} c ON c.id = i.category_id
			 WHERE i.is_enabled = true AND c.is_enabled = true
			 ORDER BY c.sort_order ASC, i.sort_order ASC, i.createtime ASC`,
		),
		db.query(
			`SELECT a.id, a.card_id, a.asset_type, a.asset_url, a.mime_type, a.sort_order,
			        COALESCE(a.is_primary, (a.metadata->>'is_primary')::boolean, false) AS is_primary,
			        COALESCE(a.is_enabled, (a.metadata->>'is_enabled')::boolean, true) AS is_enabled,
			        COALESCE(a.is_random, (a.metadata->>'is_random')::boolean, true) AS is_random,
			        a.metadata
			 FROM ${T_ASSET} a
			 JOIN ${T_ITEM} i ON i.id = a.card_id
			 JOIN ${T_CATEGORY} c ON c.id = i.category_id
			 WHERE i.is_enabled = true AND c.is_enabled = true
			   AND (a.is_enabled IS NOT FALSE)
			 ORDER BY a.sort_order ASC, a.createtime ASC`,
		),
	])

	return base.respSuccess({
		msg: '查询成功',
		data: {
			version,
			unchanged: false,
			categories: base.formatDbRows(categoryRes.rows || []),
			subgroups: base.formatDbRows(subgroupRes.rows || []),
			items: base.formatDbRows(itemRes.rows || []),
			assets: base.formatDbRows(assetRes.rows || []),
			serverTime: base.getTime(),
		},
	})
}

// GET /api/cards/content/version
routes['get:cards_content:version'] = async () => {
	const versionInfo = await read_version_async()
	return base.respSuccess({ msg: '查询成功', data: { version: Number(versionInfo.version) || 1 } })
}

/* ==========================================================================
 * 用户进度（必须登录）
 * ========================================================================== */

// POST /api/cards/progress/sync
routes['post:cards_progress:sync'] = requireAuth(async ({ req, body }) => {
	const userId = req.user?.userId
	if (!userId) return base.respFailure({ msg: '认证信息异常，请重新登录' })
	if (!check_rate_limit('progress', userId, PROGRESS_MAX_PER_MINUTE)) {
		return base.respFailure({ msg: '进度同步过于频繁，请稍后再试' })
	}

	const items = sanitize_progress_payload(body)

	for (const item of items) {
		await db.query(
			`INSERT INTO ${T_PROGRESS} (id, user_id, card_id, explored_at, last_explored_at, createtime, updatetime)
			 VALUES ($1, $2, $3, $4::timestamp, $5::timestamp, ${NOW_SQL}, ${NOW_SQL})
			 ON CONFLICT (user_id, card_id) DO UPDATE SET
				explored_at = LEAST(${T_PROGRESS}.explored_at, EXCLUDED.explored_at),
				last_explored_at = GREATEST(${T_PROGRESS}.last_explored_at, EXCLUDED.last_explored_at),
				updatetime = ${NOW_SQL}`,
			[base.getId(), userId, item.cardId || item.cardKey, item.exploredAt, item.lastExploredAt],
		)
	}

	const [merged, playStats] = await Promise.all([read_progress_async(userId), read_play_stats_async(userId)])
	return base.respSuccess({ msg: '同步成功', data: { items: merged, playStats, serverTime: base.getTime() } })
})

// GET /api/cards/progress/list
routes['get:cards_progress:list'] = requireAuth(async ({ req }) => {
	const userId = req.user?.userId
	const [items, playStats] = await Promise.all([read_progress_async(userId), read_play_stats_async(userId)])
	return base.respSuccess({ msg: '查询成功', data: { items, playStats } })
})

// POST /api/cards/progress/favorite
routes['post:cards_progress:favorite'] = requireAuth(async ({ req, body }) => {
	const userId = req.user?.userId
	const { cardId, favorite } = sanitize_favorite_payload(body)
	await db.query(
		`INSERT INTO ${T_PROGRESS} (id, user_id, card_id, favorite_at, createtime, updatetime)
			 VALUES ($1, $2, $3, CASE WHEN $4::boolean THEN ${NOW_SQL} ELSE NULL END, ${NOW_SQL}, ${NOW_SQL})
			 ON CONFLICT (user_id, card_id) DO UPDATE SET
				favorite_at = CASE WHEN $4::boolean THEN ${NOW_SQL} ELSE NULL END,
				updatetime = ${NOW_SQL}`,
		[base.getId(), userId, cardId, favorite],
	)
	return base.respSuccess({ msg: favorite ? '已收藏' : '已取消收藏', data: { cardId, cardKey: cardId, favorite } })
})

/* ==========================================================================
 * 用户认知设置（必须登录；独立表，不混入进度）
 * ========================================================================== */

// GET /api/cards/settings/get
routes['get:cards_settings:get'] = requireAuth(async ({ req }) => {
	const userId = req.user?.userId
	if (!userId) return base.respFailure({ msg: '认证信息异常，请重新登录' })
	const { rows } = await db.query(`SELECT settings FROM ${T_SETTING} WHERE user_id = $1`, [userId])
	return base.respSuccess({ msg: '查询成功', data: { settings: rows?.[0]?.settings || null } })
})

// POST /api/cards/settings/save
routes['post:cards_settings:save'] = requireAuth(async ({ req, body }) => {
	const userId = req.user?.userId
	if (!userId) return base.respFailure({ msg: '认证信息异常，请重新登录' })
	if (!check_rate_limit('settings', userId, 30)) return base.respFailure({ msg: '设置保存过于频繁，请稍后再试' })

	const settings = sanitize_cognition_settings(body.settings ?? body)
	await db.query(
		`INSERT INTO ${T_SETTING} (user_id, settings, createtime, updatetime)
		 VALUES ($1, $2::jsonb, ${NOW_SQL}, ${NOW_SQL})
		 ON CONFLICT (user_id) DO UPDATE SET
			settings = EXCLUDED.settings,
			updatetime = ${NOW_SQL}`,
		[userId, JSON.stringify(settings)],
	)
	return base.respSuccess({ msg: '设置已保存', data: { settings } })
})

/* ==========================================================================
 * 对局记录与匿名统计
 * ========================================================================== */

// POST /api/cards/play/finish
routes['post:cards_play:finish'] = async ({ req, body }) => {
	const payload = sanitize_play_payload(body)
	const user = await verifyAuth(req)
	const userId = user?.userId || null

	if (userId) {
		if (!check_rate_limit('play-user', userId, PLAY_MAX_PER_MINUTE)) return base.respFailure({ msg: '对局上报过于频繁，请稍后再试' })
	} else if (!check_rate_limit('play-ip', get_req_ip(req), PLAY_MAX_IP_PER_MINUTE)) {
		return base.respFailure({ msg: '对局上报过于频繁，请稍后再试' })
	}

	// 游客不落个人对局明细，只进匿名聚合，避免无意收集儿童行为链路
	if (userId) {
		const { rows } = await db.query(
			`INSERT INTO ${T_PLAY}
				(id, request_id, user_id, play_mode, category_id, difficulty, total_pairs, completed_pairs, duration, result, createtime)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, ${NOW_SQL})
			 ON CONFLICT (request_id) DO NOTHING
			 RETURNING id`,
			[
				base.getId(),
				payload.requestId,
				userId,
				payload.mode,
				payload.categoryId,
				payload.difficulty,
				payload.totalPairs,
				payload.completedPairs,
				payload.duration,
				payload.result,
			],
		)
		if (!rows?.length) return base.respSuccess({ msg: '对局记录已存在', data: { repeated: true } })
	}

	await upsert_stats_async([{ type: 'game_finish', objectId: payload.mode }])
	return base.respSuccess({ msg: '对局记录保存成功', data: { repeated: false } })
}

// POST /api/cards/stats/event
routes['post:cards_stats:event'] = async ({ req, body }) => {
	const events = sanitize_event_payload(body)
	if (!check_rate_limit('stats-ip', get_req_ip(req), STATS_MAX_IP_PER_MINUTE)) {
		return base.respFailure({ msg: '统计上报过于频繁，请稍后再试' })
	}
	await upsert_stats_async(events)
	return base.respSuccess({ msg: '已记录', data: { count: events.length } })
}

/** 批量聚合统计：同一请求内的重复事件合并成一次 upsert */
async function upsert_stats_async(events) {
	const agg = new Map()
	for (const event of events) {
		const key = `${event.type}|${event.objectId}`
		agg.set(key, (agg.get(key) || 0) + 1)
	}
	for (const [key, count] of agg.entries()) {
		const [type, objectId] = key.split('|')
		await db.query(
			`INSERT INTO ${T_STATS} (stat_date, event_type, object_id, count, updatetime)
			 VALUES (${TODAY_SQL}, $1, $2, $3, ${NOW_SQL})
			 ON CONFLICT (stat_date, event_type, object_id) DO UPDATE SET
				count = ${T_STATS}.count + EXCLUDED.count,
				updatetime = ${NOW_SQL}`,
			[type, objectId, count],
		)
	}
}

/* ==========================================================================
 * 管理端：分类
 * ========================================================================== */

// GET /api/cards/admin/category/select
routes['get:cards_admin_category:select'] = requireAdmin(async ({ query }) => {
	const { page, size, offset } = read_page(query)
	const keyword = sanitize_text(query.keyword ?? query.name, 50, '关键词')
	const wheres = []
	const binds = []
	if (keyword) {
		binds.push(`%${keyword}%`)
		wheres.push(`c.name ILIKE $${binds.length}`)
	}
	const whereStr = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''

	const [listRes, countRes] = await Promise.all([
		db.query(
			`SELECT c.*,
			        (SELECT COUNT(*) FROM ${T_ITEM} i WHERE i.category_id = c.id) AS item_count,
			        (SELECT COUNT(*) FROM ${T_SUBGROUP} sg WHERE sg.category_id = c.id) AS subgroup_count
			 FROM ${T_CATEGORY} c ${whereStr}
			 ORDER BY c.sort_order ASC, c.createtime ASC
			 LIMIT ${size} OFFSET ${offset}`,
			binds,
		),
		db.query(`SELECT COUNT(*) AS total FROM ${T_CATEGORY} c ${whereStr}`, binds),
	])

	return base.respSuccess({
		msg: '查询成功',
		total: Number(countRes.rows?.[0]?.total) || 0,
		data: base.formatDbRows(listRes.rows || []),
	})
})

// GET /api/cards/admin/category/detail
routes['get:cards_admin_category:detail'] = requireAdmin(async ({ query }) => {
	const id = sanitize_text(query.id, 20, '分类 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	const { rows } = await db.query(
		`SELECT c.*,
		        (SELECT COUNT(*) FROM ${T_ITEM} i WHERE i.category_id = c.id) AS item_count
		 FROM ${T_CATEGORY} c WHERE c.id = $1`,
		[id],
	)
	return base.respSuccess({ msg: '查询成功', data: base.formatDbRows(rows || [])[0] || {} })
})

// POST /api/cards/admin/category/insert
routes['post:cards_admin_category:insert'] = requireAdmin(async ({ body }) => {
	const payload = sanitize_category_payload(body)
	if (payload.parent_id) {
		const parentRes = await db.query(`SELECT id FROM ${T_CATEGORY} WHERE id = $1`, [payload.parent_id])
		if (!parentRes.rows?.length) return base.respFailure({ msg: '父级分类不存在' })
	}

	const id = base.getId()
	try {
		await db.query(
			`INSERT INTO ${T_CATEGORY}
					(id, name, parent_id, description, icon, theme_color, sort_order, is_enabled,
					 odd_participating, odd_allow_ungrouped, odd_default_question, prompt_audio_url, publish_status, createtime)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 1, ${NOW_SQL})`,
			[
				id,
				payload.name,
				payload.parent_id,
				payload.description,
				payload.icon,
				payload.theme_color,
				payload.sort_order,
				payload.is_enabled,
				Boolean(payload.odd_participating),
				payload.odd_allow_ungrouped !== false,
				payload.odd_default_question || '',
				payload.prompt_audio_url || '',
			],
		)
	} catch (error) {
		if (String(error.message).includes('duplicate key')) return base.respFailure({ msg: '分类创建失败，请重试' })
		throw error
	}
	await bump_version_async('category')
	return base.respSuccess({ msg: '新增成功', data: id })
})

// POST /api/cards/admin/category/update
routes['post:cards_admin_category:update'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 20, '分类 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	const payload = sanitize_category_payload(body, { partial: true })
	const fields = Object.keys(payload)
	if (!fields.length) return base.respFailure({ msg: '没有可更新的字段' })

	if (payload.parent_id) {
		if (payload.parent_id === id) return base.respFailure({ msg: '父级分类不能是自己' })
		const parentRes = await db.query(`SELECT id FROM ${T_CATEGORY} WHERE id = $1`, [payload.parent_id])
		if (!parentRes.rows?.length) return base.respFailure({ msg: '父级分类不存在' })
	}

	const updates = fields.map((field, index) => `${field} = $${index + 1}`)
	const binds = fields.map(field => payload[field])
	binds.push(base.getTime())
	updates.push(`updatetime = $${binds.length}`)
	binds.push(id)

	try {
		await db.query(`UPDATE ${T_CATEGORY} SET ${updates.join(', ')} WHERE id = $${binds.length}`, binds)
	} catch (error) {
		if (String(error.message).includes('duplicate key')) return base.respFailure({ msg: '分类创建失败，请重试' })
		throw error
	}
	await bump_version_async('category')
	// 分类发布 / 启用 / 名称等变化都可能让原缺口恢复或失效
	await resolve_content_gaps_after_change_async([id], 'category_updated')
	return base.respSuccess({ msg: '编辑成功', data: id })
})

// POST /api/cards/admin/category/delete
routes['post:cards_admin_category:delete'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 20, '分类 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })

	const itemRes = await db.query(`SELECT COUNT(*) AS total FROM ${T_ITEM} WHERE category_id = $1`, [id])
	if ((Number(itemRes.rows?.[0]?.total) || 0) > 0) {
		return base.respFailure({ msg: '该分类下还有卡片，请先移动或删除卡片' })
	}
	const childRes = await db.query(`SELECT COUNT(*) AS total FROM ${T_CATEGORY} WHERE parent_id = $1`, [id])
	if ((Number(childRes.rows?.[0]?.total) || 0) > 0) {
		return base.respFailure({ msg: '该分类下还有子分类，请先处理子分类' })
	}

	await db.query(`DELETE FROM ${T_CATEGORY} WHERE id = $1`, [id])
	await bump_version_async('category')
	return base.respSuccess({ msg: '删除成功', data: id })
})

/* ==========================================================================
 * 管理端：卡片与素材
 * ========================================================================== */

// GET /api/cards/admin/item/select
routes['get:cards_admin_item:select'] = requireAdmin(async ({ query }) => {
	const { page, size, offset } = read_page(query)
	const keyword = sanitize_text(query.keyword ?? query.label, 50, '关键词')
	const categoryId = sanitize_text(query.category_id, 20, '分类')
	const subgroupId = sanitize_text(query.subgroup_id, 30, '语义子组')
	const enabled = query.is_enabled
	const assetFilter = sanitize_text(query.asset_filter, 30, '素材筛选')

	const wheres = []
	const binds = []
	if (keyword) {
		binds.push(`%${keyword}%`)
		wheres.push(`(i.label ILIKE $${binds.length} OR i.pinyin ILIKE $${binds.length} OR i.id = $${binds.length})`)
	}
	if (categoryId) {
		binds.push(categoryId)
		wheres.push(`i.category_id = $${binds.length}`)
	}
	if (subgroupId === '__ungrouped__') {
		wheres.push(`COALESCE(i.subgroup_id, '') = ''`)
	} else if (subgroupId) {
		binds.push(subgroupId)
		wheres.push(`i.subgroup_id = $${binds.length}`)
	}
	if (enabled !== undefined && enabled !== '') {
		binds.push(String(enabled) === 'true' || String(enabled) === '1')
		wheres.push(`i.is_enabled = $${binds.length}`)
	}
	if (assetFilter === 'no_visual') {
		wheres.push(
			`NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.is_enabled = true AND a.asset_type IN ('image', 'thumbnail', 'emoji') AND COALESCE(a.asset_url, '') <> '')`,
		)
	} else if (assetFilter === 'single_visual') {
		wheres.push(
			`(SELECT COUNT(DISTINCT CASE WHEN a.asset_type = 'emoji' THEN COALESCE(NULLIF(a.metadata->>'emoji', ''), REPLACE(a.asset_url, 'emoji:', '')) ELSE split_part(split_part(a.asset_url, '?', 1), '#', 1) END) FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.is_enabled = true AND a.is_random = true AND a.asset_type IN ('image', 'thumbnail', 'emoji') AND COALESCE(a.asset_url, '') <> '') < 2`,
		)
	} else if (assetFilter === 'missing_zh_name') {
		wheres.push(
			`(COALESCE(TRIM(i.label), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', '') = 'zh' AND COALESCE(a.metadata->>'role', 'detail') = 'name'))`,
		)
	} else if (assetFilter === 'missing_en_name') {
		wheres.push(
			`(COALESCE(TRIM(i.en_label), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', '') = 'en'))`,
		)
	} else if (assetFilter === 'missing_zh_detail') {
		wheres.push(
			`(COALESCE(TRIM(i.description), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', 'zh') = 'zh' AND COALESCE(a.metadata->>'role', 'detail') = 'detail'))`,
		)
	} else if (assetFilter === 'missing_narration') {
		wheres.push(
			`((COALESCE(TRIM(i.label), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', '') = 'zh' AND COALESCE(a.metadata->>'role', 'detail') = 'name')) OR (COALESCE(TRIM(i.en_label), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', '') = 'en')) OR (COALESCE(TRIM(i.description), '') <> '' AND NOT EXISTS (SELECT 1 FROM ${T_ASSET} a WHERE a.card_id = i.id AND a.asset_type = 'narration' AND a.is_enabled = true AND COALESCE(a.asset_url, '') <> '' AND COALESCE(a.metadata->>'lang', 'zh') = 'zh' AND COALESCE(a.metadata->>'role', 'detail') = 'detail')))`,
		)
	} else if (assetFilter === 'excluded_any') {
		wheres.push(`COALESCE(i.excluded_games, '') <> ''`)
	}
	const whereStr = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''

	const [listRes, countRes] = await Promise.all([
		db.query(
			`SELECT i.*, c.name AS category_name, c.sort_order AS category_sort,
			        COALESCE(sg.name, '') AS subgroup_name,
			        (SELECT a.asset_type
			         FROM ${T_ASSET} a
			         WHERE a.card_id = i.id AND a.is_enabled = true AND a.asset_type IN ('image', 'thumbnail', 'emoji')
			         ORDER BY a.is_primary DESC, a.sort_order ASC, a.createtime ASC
			         LIMIT 1) AS primary_asset_type,
			        (SELECT a.asset_url
			         FROM ${T_ASSET} a
			         WHERE a.card_id = i.id AND a.is_enabled = true AND a.asset_type IN ('image', 'thumbnail', 'emoji')
			         ORDER BY a.is_primary DESC, a.sort_order ASC, a.createtime ASC
			         LIMIT 1) AS primary_asset_url,
			        (SELECT COALESCE(a.metadata->>'emoji', CASE WHEN a.asset_type = 'emoji' THEN REPLACE(a.asset_url, 'emoji:', '') ELSE '' END)
			         FROM ${T_ASSET} a
			         WHERE a.card_id = i.id AND a.is_enabled = true AND a.asset_type IN ('image', 'thumbnail', 'emoji')
			         ORDER BY a.is_primary DESC, a.sort_order ASC, a.createtime ASC
			         LIMIT 1) AS primary_emoji
			 FROM ${T_ITEM} i
			 LEFT JOIN ${T_CATEGORY} c ON c.id = i.category_id
			 LEFT JOIN ${T_SUBGROUP} sg ON sg.id = i.subgroup_id
			 ${whereStr}
			 ORDER BY c.sort_order ASC NULLS LAST, i.sort_order ASC, i.createtime ASC
			 LIMIT ${size} OFFSET ${offset}`,
			binds,
		),
		db.query(`SELECT COUNT(*) AS total FROM ${T_ITEM} i ${whereStr}`, binds),
	])

	const rows = base.formatDbRows(listRes.rows || [])
	const cardIds = rows.map(row => row.id).filter(Boolean)
	if (cardIds.length > 0) {
		const assetRes = await db.query(
			`SELECT id, card_id, asset_type, asset_url, mime_type, sort_order,
			        COALESCE(is_primary, (metadata->>'is_primary')::boolean, false) AS is_primary,
			        COALESCE(is_enabled, (metadata->>'is_enabled')::boolean, true) AS is_enabled,
			        COALESCE(is_random, (metadata->>'is_random')::boolean, true) AS is_random,
			        metadata
			 FROM ${T_ASSET}
			 WHERE card_id = ANY($1)
			 ORDER BY is_primary DESC, sort_order ASC, createtime ASC`,
			[cardIds],
		)
		const assetsByCard = new Map()
		for (const asset of base.formatDbRows(assetRes.rows || [])) {
			const list = assetsByCard.get(asset.card_id) || []
			list.push(asset)
			assetsByCard.set(asset.card_id, list)
		}
		for (const row of rows) {
			row.assets = assetsByCard.get(row.id) || []
		}
	}

	return base.respSuccess({
		msg: '查询成功',
		total: Number(countRes.rows?.[0]?.total) || 0,
		data: rows,
	})
})

// GET /api/cards/admin/item/detail
routes['get:cards_admin_item:detail'] = requireAdmin(async ({ query }) => {
	const id = sanitize_text(query.id, 20, '卡片 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	const [itemRes, assetRes] = await Promise.all([
		db.query(
			`SELECT i.*, c.name AS category_name
			 FROM ${T_ITEM} i LEFT JOIN ${T_CATEGORY} c ON c.id = i.category_id
			 WHERE i.id = $1`,
			[id],
		),
		db.query(
			`SELECT id, asset_type, asset_url, mime_type, sort_order,
			        COALESCE(is_primary, (metadata->>'is_primary')::boolean, false) AS is_primary,
			        COALESCE(is_enabled, (metadata->>'is_enabled')::boolean, true) AS is_enabled,
			        COALESCE(is_random, (metadata->>'is_random')::boolean, true) AS is_random,
			        metadata
			 FROM ${T_ASSET} WHERE card_id = $1
			 ORDER BY asset_type ASC, sort_order ASC`,
			[id],
		),
	])
	const data = base.formatDbRows(itemRes.rows || [])[0] || {}
	if (data.id) data.assets = base.formatDbRows(assetRes.rows || [])
	return base.respSuccess({ msg: '查询成功', data })
})

// POST /api/cards/admin/item/insert
routes['post:cards_admin_item:insert'] = requireAdmin(async ({ body }) => {
	const category = await read_category_async(body.category_id)
	if (!category) return base.respFailure({ msg: '所属分类不存在' })
	const payload = sanitize_item_payload(body)
	const assets = sanitize_assets(body.assets)

	const id = base.getId()
	try {
		await db.query(
			`INSERT INTO ${T_ITEM}
					(id, category_id, subgroup_id, label, pinyin, en_label, description, knowledge,
					 play_modes, excluded_games, sort_order, is_enabled, publish_status, createtime)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 1, ${NOW_SQL})`,
			[
				id,
				payload.category_id,
				payload.subgroup_id || '',
				payload.label,
				payload.pinyin,
				payload.en_label,
				payload.description,
				payload.knowledge,
				payload.play_modes,
				payload.excluded_games || '',
				payload.sort_order,
				payload.is_enabled,
			],
		)
	} catch (error) {
		if (String(error.message).includes('duplicate key')) return base.respFailure({ msg: '卡片创建失败，请重试' })
		throw error
	}

	if (assets?.length) await insert_assets_async(id, assets)
	await bump_version_async(assets?.length ? ['item', 'asset'] : 'item')
	await resolve_content_gaps_after_change_async([payload.category_id], 'item_inserted')
	return base.respSuccess({ msg: '新增成功', data: id })
})

/** 在单连接数据库事务中执行写操作；失败自动回滚，避免半写或素材丢失 */
async function run_in_transaction_async(fn) {
	const client = await db.connect()
	try {
		await client.query('BEGIN')
		const result = await fn(client)
		await client.query('COMMIT')
		return result
	} catch (error) {
		await client.query('ROLLBACK').catch(() => {})
		throw error
	} finally {
		client.release()
	}
}

// POST /api/cards/admin/item/update
routes['post:cards_admin_item:update'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 20, '卡片 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	const payload = sanitize_item_payload(body, { partial: true })
	const assets = sanitize_assets(body.assets)
	if (payload.category_id) await assert_category_exists(payload.category_id)

	const fields = Object.keys(payload)
	if (!fields.length && !assets) return base.respFailure({ msg: '没有可更新的字段' })

	// 记录修改前的分类：卡片在分类之间移动时，原分类与新分类都要重新检查缺口
	const beforeRes = await db.query(`SELECT category_id FROM ${T_ITEM} WHERE id = $1`, [id])
	const beforeCategoryId = beforeRes.rows?.[0]?.category_id || ''

	const updates = []
	const binds = []
	for (const field of fields) {
		binds.push(payload[field])
		updates.push(`${field} = $${binds.length}`)
	}
	if (updates.length) {
		binds.push(base.getTime())
		updates.push(`updatetime = $${binds.length}`)
		binds.push(id)
	}

	try {
		await run_in_transaction_async(async client => {
			if (updates.length) {
				await client.query(`UPDATE ${T_ITEM} SET ${updates.join(', ')} WHERE id = $${binds.length}`, binds)
			}
			if (assets) {
				await client.query(`DELETE FROM ${T_ASSET} WHERE card_id = $1`, [id])
				if (assets.length) await insert_assets_async(id, assets, client)
			}
		})
	} catch (error) {
		if (String(error.message).includes('duplicate key')) return base.respFailure({ msg: '卡片创建失败，请重试' })
		throw error
	}

	await bump_version_async(assets ? ['item', 'asset'] : 'item')
	await resolve_content_gaps_after_change_async([beforeCategoryId, payload.category_id], 'item_updated')
	return base.respSuccess({ msg: '编辑成功', data: id })
})

// POST /api/cards/admin/item/delete
routes['post:cards_admin_item:delete'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 20, '卡片 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	// 用户进度按 card_id 保存，卡片删除不会连带删除历史进度
	const beforeRes = await db.query(`SELECT category_id FROM ${T_ITEM} WHERE id = $1`, [id])
	const beforeCategoryId = beforeRes.rows?.[0]?.category_id || ''
	await run_in_transaction_async(async client => {
		await client.query(`DELETE FROM ${T_ASSET} WHERE card_id = $1`, [id])
		await client.query(`DELETE FROM ${T_ITEM} WHERE id = $1`, [id])
	})
	await bump_version_async('item')
	await resolve_content_gaps_after_change_async([beforeCategoryId], 'item_deleted')
	return base.respSuccess({ msg: '删除成功', data: id })
})

// POST /api/cards/admin/item/duplicate
routes['post:cards_admin_item:duplicate'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 20, '卡片 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })

	const itemRes = await db.query(`SELECT * FROM ${T_ITEM} WHERE id = $1`, [id])
	const source = itemRes.rows?.[0]
	if (!source) return base.respFailure({ msg: '原卡片不存在' })

	const newId = base.getId()
	try {
		await db.query(
			`INSERT INTO ${T_ITEM}
				(id, category_id, subgroup_id, label, pinyin, en_label, description, knowledge,
				 play_modes, excluded_games, sort_order, is_enabled, publish_status, createtime)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, false, 1, ${NOW_SQL})`,
			[
				newId,
				source.category_id,
				source.subgroup_id || '',
				`${source.label}（副本）`.slice(0, 50),
				source.pinyin,
				source.en_label,
				source.description,
				source.knowledge,
				source.play_modes,
				source.excluded_games || '',
				(source.sort_order || 0) + 1,
			],
		)
	} catch (error) {
		if (String(error.message).includes('duplicate key')) return base.respFailure({ msg: '复制失败：卡片标识冲突，请重试' })
		throw error
	}

	// 复制素材关联（不复制二进制）
	const assetRes = await db.query(
		`SELECT asset_type, asset_url, mime_type, sort_order,
		        COALESCE(is_primary, (metadata->>'is_primary')::boolean, false) AS is_primary,
		        COALESCE(is_enabled, (metadata->>'is_enabled')::boolean, true) AS is_enabled,
		        COALESCE(is_random, (metadata->>'is_random')::boolean, true) AS is_random,
		        metadata
		 FROM ${T_ASSET} WHERE card_id = $1`,
		[id],
	)
	for (const asset of assetRes.rows || []) {
		await db.query(
			`INSERT INTO ${T_ASSET} (id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, ${NOW_SQL})`,
			[
				base.getId(),
				newId,
				asset.asset_type,
				asset.asset_url,
				asset.mime_type,
				asset.sort_order,
				Boolean(asset.is_primary),
				asset.is_enabled !== false,
				asset.is_random !== false,
				typeof asset.metadata === 'string' ? asset.metadata : JSON.stringify(asset.metadata || {}),
			],
		)
	}

	await bump_version_async('item')
	await resolve_content_gaps_after_change_async([source.category_id], 'item_duplicated')
	return base.respSuccess({ msg: '复制成功，副本为停用状态', data: newId })
})

// POST /api/cards/admin/item/batch
routes['post:cards_admin_item:batch'] = requireAdmin(async ({ body }) => {
	const rawIds = Array.isArray(body?.ids) ? body.ids : []
	const ids = [...new Set(rawIds.map(id => sanitize_text(id, 20, '卡片 id')).filter(Boolean))]
	if (!ids.length) return base.respFailure({ msg: '请至少选择一张卡片' })
	if (ids.length > 100) return base.respFailure({ msg: '单次批量操作最多支持 100 张卡片' })

	const action = sanitize_text(body?.action, 30, '批量动作')
	const beforeRes = await db.query(`SELECT DISTINCT category_id FROM ${T_ITEM} WHERE id = ANY($1)`, [ids])
	const affectedCategories = (beforeRes.rows || []).map(row => row.category_id).filter(Boolean)

	if (action === 'enable' || action === 'disable') {
		const nextEnabled = action === 'enable'
		await db.query(`UPDATE ${T_ITEM} SET is_enabled = $1, updatetime = ${NOW_SQL} WHERE id = ANY($2)`, [nextEnabled, ids])
		await bump_version_async('item')
		await resolve_content_gaps_after_change_async(affectedCategories, `item_batch_${action}`)
		return base.respSuccess({ msg: `已批量${nextEnabled ? '启用' : '停用'} ${ids.length} 张卡片`, data: { count: ids.length } })
	}

	if (action === 'set_category') {
		const categoryId = sanitize_text(body?.category_id, 20, '目标分类')
		await assert_category_exists(categoryId)
		await db.query(`UPDATE ${T_ITEM} SET category_id = $1, updatetime = ${NOW_SQL} WHERE id = ANY($2)`, [categoryId, ids])
		await bump_version_async('item')
		await resolve_content_gaps_after_change_async([...affectedCategories, categoryId], 'item_batch_category')
		return base.respSuccess({ msg: `已批量移动 ${ids.length} 张卡片`, data: { count: ids.length } })
	}

	if (action === 'set_excluded_games') {
		const excluded = Array.isArray(body?.excluded_games) ? body.excluded_games : String(body?.excluded_games || '').split(',')
		const cleanExcluded = [...new Set(excluded.map(mode => sanitize_text(mode, 20, '排除玩法').toLowerCase()).filter(Boolean))]
		if (cleanExcluded.some(mode => !PLAY_MODES.includes(mode))) throw new CardsPayloadError('存在不支持的排除玩法')
		await db.query(`UPDATE ${T_ITEM} SET excluded_games = $1, updatetime = ${NOW_SQL} WHERE id = ANY($2)`, [cleanExcluded.join(','), ids])
		await bump_version_async('item')
		await resolve_content_gaps_after_change_async(affectedCategories, 'item_batch_excluded_games')
		return base.respSuccess({ msg: `已更新 ${ids.length} 张卡片的排除玩法`, data: { count: ids.length } })
	}

	if (action === 'set_subgroup') {
		const subgroupId = sanitize_text(body?.subgroup_id, 30, '语义子组')
		if (subgroupId) {
			const sgRes = await db.query(`SELECT id, category_id FROM ${T_SUBGROUP} WHERE id = $1`, [subgroupId])
			const sg = sgRes.rows?.[0]
			if (!sg) return base.respFailure({ msg: '语义子组不存在' })
			await db.query(
				`UPDATE ${T_ITEM} SET subgroup_id = $1, updatetime = ${NOW_SQL} WHERE id = ANY($2) AND category_id = $3`,
				[subgroupId, ids, sg.category_id],
			)
		} else {
			await db.query(`UPDATE ${T_ITEM} SET subgroup_id = '', updatetime = ${NOW_SQL} WHERE id = ANY($1)`, [ids])
		}
		await bump_version_async('item')
		return base.respSuccess({ msg: `已更新所选卡片的语义子组`, data: { count: ids.length } })
	}

	return base.respFailure({ msg: '不支持的批量操作类型' })
})

/* ==========================================================================
 * 管理端：语义子组与挑一挑提问语音
 * ========================================================================== */

// GET /api/cards/admin/subgroup/select
routes['get:cards_admin_subgroup:select'] = requireAdmin(async ({ query }) => {
	const categoryId = sanitize_text(query.category_id, 20, '所属分类')
	const binds = []
	const whereStr = categoryId ? `WHERE sg.category_id = $1` : ''
	if (categoryId) binds.push(categoryId)

	const { rows } = await db.query(
		`SELECT sg.*, c.name AS category_name,
		        (SELECT COUNT(*) FROM ${T_ITEM} i WHERE i.subgroup_id = sg.id) AS item_count
		 FROM ${T_SUBGROUP} sg
		 LEFT JOIN ${T_CATEGORY} c ON c.id = sg.category_id
		 ${whereStr}
		 ORDER BY sg.sort_order ASC, sg.createtime ASC`,
		binds,
	)
	return base.respSuccess({ msg: '查询成功', data: base.formatDbRows(rows || []) })
})

// POST /api/cards/admin/subgroup/insert
routes['post:cards_admin_subgroup:insert'] = requireAdmin(async ({ body }) => {
	const payload = sanitize_subgroup_payload(body)
	await assert_category_exists(payload.category_id)
	const id = base.getId()
	await db.query(
		`INSERT INTO ${T_SUBGROUP} (id, category_id, name, question, prompt_audio_url, sort_order, is_enabled, createtime)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, ${NOW_SQL})`,
		[id, payload.category_id, payload.name, payload.question || `哪一个是${payload.name}？`, payload.prompt_audio_url || '', payload.sort_order, payload.is_enabled],
	)
	await bump_version_async('category')
	return base.respSuccess({ msg: '新增子组成功', data: id })
})

// POST /api/cards/admin/subgroup/update
routes['post:cards_admin_subgroup:update'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 30, '子组 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	const payload = sanitize_subgroup_payload(body, { partial: true })
	if (payload.category_id) await assert_category_exists(payload.category_id)

	const fields = Object.keys(payload)
	if (!fields.length) return base.respFailure({ msg: '没有可更新的字段' })
	const updates = fields.map((field, idx) => `${field} = $${idx + 1}`)
	const binds = fields.map(field => payload[field])
	binds.push(base.getTime())
	updates.push(`updatetime = $${binds.length}`)
	binds.push(id)

	await db.query(`UPDATE ${T_SUBGROUP} SET ${updates.join(', ')} WHERE id = $${binds.length}`, binds)
	await bump_version_async('category')
	return base.respSuccess({ msg: '更新子组成功', data: id })
})

// POST /api/cards/admin/subgroup/delete
routes['post:cards_admin_subgroup:delete'] = requireAdmin(async ({ body }) => {
	const id = sanitize_text(body.id, 30, '子组 id')
	if (!id) return base.respFailure({ msg: 'id 参数缺失' })
	await db.query(`UPDATE ${T_ITEM} SET subgroup_id = '' WHERE subgroup_id = $1`, [id])
	await db.query(`DELETE FROM ${T_SUBGROUP} WHERE id = $1`, [id])
	await bump_version_async(['category', 'item'])
	return base.respSuccess({ msg: '删除子组成功', data: id })
})

// POST /api/cards/admin/prompt_audio/generate
// 支持单条合成（targetType: 'category' | 'subgroup', id）或按分类一键补齐（category_id, onlyMissing）
routes['post:cards_admin_prompt_audio:generate'] = requireAdmin(async ({ body }) => {
	const targetType = sanitize_text(body?.targetType, 20, '目标类型')
	const id = sanitize_text(body?.id, 30, '目标 id')
	const categoryId = sanitize_text(body?.category_id, 20, '分类 id')
	const onlyMissing = body?.onlyMissing !== false

	const stamp = Date.now()
	const jobs = []
	if (targetType === 'category' && id) {
		const { rows } = await db.query(`SELECT id, name, odd_default_question, prompt_audio_url FROM ${T_CATEGORY} WHERE id = $1`, [id])
		const cat = rows?.[0]
		if (!cat) return base.respFailure({ msg: '分类不存在' })
		const text = sanitize_text(body?.question, 100, '提问句式') || cat.odd_default_question || `哪一个是${cat.name}？`
		jobs.push({ table: T_CATEGORY, id: cat.id, text, key: `apps/cards/prompts/odd_pos_${cat.id}_${stamp}.mp3`, oldUrl: cat.prompt_audio_url || '' })
	} else if (targetType === 'subgroup' && id) {
		const { rows } = await db.query(`SELECT id, name, question, prompt_audio_url FROM ${T_SUBGROUP} WHERE id = $1`, [id])
		const sg = rows?.[0]
		if (!sg) return base.respFailure({ msg: '子组不存在' })
		const text = sanitize_text(body?.question, 100, '提问句式') || sg.question || `哪一个是${sg.name}？`
		jobs.push({ table: T_SUBGROUP, id: sg.id, text, key: `apps/cards/prompts/odd_pos_${sg.id}_${stamp}.mp3`, oldUrl: sg.prompt_audio_url || '' })
	} else if (categoryId) {
		const [catRes, sgRes] = await Promise.all([
			db.query(`SELECT id, name, odd_participating, odd_allow_ungrouped, odd_default_question, prompt_audio_url FROM ${T_CATEGORY} WHERE id = $1`, [categoryId]),
			db.query(`SELECT id, name, question, prompt_audio_url FROM ${T_SUBGROUP} WHERE category_id = $1 AND is_enabled = true ORDER BY sort_order ASC`, [categoryId]),
		])
		const cat = catRes.rows?.[0]
		if (cat && cat.odd_participating && cat.odd_allow_ungrouped && (!onlyMissing || !cat.prompt_audio_url)) {
			const text = cat.odd_default_question || `哪一个是${cat.name}？`
			jobs.push({ table: T_CATEGORY, id: cat.id, text, key: `apps/cards/prompts/odd_pos_${cat.id}_${stamp}.mp3`, oldUrl: cat.prompt_audio_url || '' })
		}
		for (const sg of sgRes.rows || []) {
			if (onlyMissing && sg.prompt_audio_url) continue
			jobs.push({ table: T_SUBGROUP, id: sg.id, text: sg.question || `哪一个是${sg.name}？`, key: `apps/cards/prompts/odd_pos_${sg.id}_${stamp}.mp3`, oldUrl: sg.prompt_audio_url || '' })
		}
	} else {
		return base.respFailure({ msg: '缺少目标参数' })
	}

	if (!jobs.length) return base.respSuccess({ msg: '所有提问语音已就绪', data: { generated: 0, urls: [] } })

	const urls = []
	for (const job of jobs) {
		const buf = await synthesize_zh_prompt_buffer_async(job.text)
		const url = await upload_narration_buffer_async(job.key, buf)
		await db.query(`UPDATE ${job.table} SET prompt_audio_url = $1, updatetime = ${NOW_SQL} WHERE id = $2`, [url, job.id])
		// 清理旧的提示音文件（避免冗余与覆盖缓存问题）
		if (job.oldUrl && job.oldUrl.includes('/apps/cards/prompts/')) {
			try {
				const oldKey = new URL(job.oldUrl).pathname.replace(/^\//, '')
				if (oldKey && oldKey !== job.key) await storageProvider.deleteFile('cdn', oldKey)
			} catch {
				// ignore
			}
		}
		urls.push({ id: job.id, url, text: job.text })
	}
	await bump_version_async('category')
	return base.respSuccess({ msg: `已生成 ${urls.length} 条提问语音`, data: { generated: urls.length, urls } })
})

/** 将内存中的音频 Buffer 直接上传至七牛云 cdn 桶（覆盖同 key） */
function upload_narration_buffer_async(key, buffer) {
	const bucketName = storageProvider.getBucketName('cdn')
	const { token, domain } = storageProvider.getUploadToken('cdn', { scope: `${bucketName}:${key}` })
	const config = new qiniu.conf.Config()
	config.zone = qiniu.zone.Zone_z0
	const formUploader = new qiniu.form_up.FormUploader(config)
	const putExtra = new qiniu.form_up.PutExtra()
	putExtra.mimeType = 'audio/mpeg'
	return new Promise((resolve, reject) => {
		formUploader.put(token, key, buffer, putExtra, (err, respBody, respInfo) => {
			if (err) return reject(err)
			if (respInfo?.statusCode === 200) {
				const origin = String(domain || 'https://cdn.zengjin.work').replace(/\/$/, '')
				return resolve(`${origin}/${key}`)
			}
			reject(new Error(`七牛上传失败 (${respInfo?.statusCode || 'unknown'})`))
		})
	})
}

// POST /api/cards/admin/narration/generate
routes['post:cards_admin_narration:generate'] = requireAdmin(async ({ body }) => {
	const result = await generate_card_narrations_async({
		label: body?.label,
		en_label: body?.en_label,
		description: body?.description,
		targets: body?.targets,
	})
	return base.respSuccess({
		msg: result.tracks.length ? `已生成 ${result.tracks.length} 条语音` : '对应字段为空，未生成语音',
		data: result,
	})
})

// POST /api/cards/admin/narration/batch_generate
routes['post:cards_admin_narration:batch_generate'] = requireAdmin(async ({ body }) => {
	const rawIds = Array.isArray(body?.ids) ? body.ids : []
	const ids = [...new Set(rawIds.map(id => sanitize_text(id, 20, '卡片 id')).filter(Boolean))]
	if (!ids.length) return base.respFailure({ msg: '请至少选择一张卡片' })
	if (ids.length > 15) return base.respFailure({ msg: '单次批量生成语音最多支持 15 张卡片' })

	const overwrite = body?.overwrite === true
	const [itemRes, assetRes] = await Promise.all([
		db.query(`SELECT id, label, en_label, description FROM ${T_ITEM} WHERE id = ANY($1)`, [ids]),
		db.query(`SELECT id, card_id, asset_url, is_enabled, metadata FROM ${T_ASSET} WHERE card_id = ANY($1) AND asset_type = 'narration'`, [ids]),
	])
	const assetsByCard = new Map()
	for (const asset of assetRes.rows || []) {
		const list = assetsByCard.get(asset.card_id) || []
		list.push(asset)
		assetsByCard.set(asset.card_id, list)
	}

	let generatedTracks = 0
	let updatedCards = 0
	const errors = []

	for (const item of itemRes.rows || []) {
		const existing = assetsByCard.get(item.id) || []
		const hasSlot = (lang, role) =>
			existing.some(a => {
				if (a.is_enabled === false || !a.asset_url) return false
				const metaLang = a.metadata?.lang || (/^en/i.test(a.metadata?.voice || '') ? 'en' : 'zh')
				const metaRole = a.metadata?.role || (metaLang === 'en' ? 'name' : 'detail')
				return metaLang === lang && metaRole === role
			})

		const targets = []
		if (String(item.label || '').trim() && (overwrite || !hasSlot('zh', 'name'))) targets.push('zh/name')
		if (String(item.en_label || '').trim() && (overwrite || !hasSlot('en', 'name'))) targets.push('en/name')
		if (String(item.description || '').trim() && (overwrite || !hasSlot('zh', 'detail'))) targets.push('zh/detail')
		if (!targets.length) continue

		try {
			const { tracks } = await generate_card_narrations_async({
				label: item.label,
				en_label: item.en_label,
				description: item.description,
				targets,
			})
			for (const track of tracks) {
				const buffer = Buffer.from(track.base64, 'base64')
				const key = `apps/cards/narration/${item.id}_${track.lang}_${track.role}.mp3`
				const url = await upload_narration_buffer_async(key, buffer)

				const oldIds = existing
					.filter(a => {
						const metaLang = a.metadata?.lang || (/^en/i.test(a.metadata?.voice || '') ? 'en' : 'zh')
						const metaRole = a.metadata?.role || (metaLang === 'en' ? 'name' : 'detail')
						return metaLang === track.lang && metaRole === track.role
					})
					.map(a => a.id)
				if (oldIds.length) await db.query(`DELETE FROM ${T_ASSET} WHERE id = ANY($1)`, [oldIds])

				await db.query(
					`INSERT INTO ${T_ASSET} (id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
					 VALUES ($1, $2, 'narration', $3, 'audio/mpeg', 100, false, true, false, $4::jsonb, ${NOW_SQL})`,
					[base.getId(), item.id, url, JSON.stringify(track.metadata || {})],
				)
				generatedTracks++
			}
			if (tracks.length) updatedCards++
		} catch (error) {
			errors.push({ id: item.id, label: item.label, message: error.message })
		}
	}

	if (generatedTracks > 0) await bump_version_async('asset')
	return base.respSuccess({
		msg: generatedTracks ? `已为 ${updatedCards} 张卡片补齐 ${generatedTracks} 条语音` : '所选卡片暂无需要补齐的语音',
		data: { updatedCards, generatedTracks, errors },
	})
})

async function read_category_async(categoryId) {
	const id = sanitize_text(categoryId, 20, '所属分类')
	if (!id) return null
	const { rows } = await db.query(`SELECT id, name FROM ${T_CATEGORY} WHERE id = $1`, [id])
	return rows?.[0] || null
}

async function assert_category_exists(categoryId) {
	const category = await read_category_async(categoryId)
	if (!category) throw new CardsPayloadError('所属分类不存在')
	return category
}

async function insert_assets_async(cardId, assets, executor = db) {
	for (const asset of assets) {
		const assetId = asset.id || base.getId()
		await executor.query(
			`INSERT INTO ${T_ASSET} (id, card_id, asset_type, asset_url, mime_type, sort_order, is_primary, is_enabled, is_random, metadata, createtime)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, ${NOW_SQL})`,
			[
				assetId,
				cardId,
				asset.asset_type,
				asset.asset_url,
				asset.mime_type,
				asset.sort_order,
				Boolean(asset.is_primary),
				asset.is_enabled !== false,
				asset.is_random !== false,
				JSON.stringify(asset.metadata || {}),
			],
		)
	}
}

/* ==========================================================================
 * 管理端：统计
 * ========================================================================== */

// GET /api/cards/admin/stats/overview
routes['get:cards_admin_stats:overview'] = requireAdmin(async () => {
	const [contentRes, statsRes, dailyRes, playRes, objectRes] = await Promise.all([
		db.query(
			`SELECT
				(SELECT COUNT(*) FROM ${T_CATEGORY}) AS category_count,
				(SELECT COUNT(*) FROM ${T_ITEM}) AS item_count,
				(SELECT COUNT(*) FROM ${T_ITEM} WHERE is_enabled = true) AS published_item_count`,
		),
		db.query(
			`SELECT event_type, SUM(count) AS total
			 FROM ${T_STATS}
			 WHERE stat_date >= ${TODAY_SQL} - INTERVAL '29 days'
			 GROUP BY event_type`,
		),
		db.query(
			`SELECT stat_date, event_type, SUM(count) AS total
			 FROM ${T_STATS}
			 WHERE stat_date >= ${TODAY_SQL} - INTERVAL '13 days'
			 GROUP BY stat_date, event_type
			 ORDER BY stat_date ASC`,
		),
		db.query(
			`SELECT play_mode, COUNT(*) AS total, COALESCE(SUM(duration), 0) AS duration
			 FROM ${T_PLAY}
			 GROUP BY play_mode`,
		),
		db.query(
			`SELECT event_type, object_id, SUM(count) AS total
			 FROM ${T_STATS}
			 WHERE stat_date >= ${TODAY_SQL} - INTERVAL '29 days'
			   AND event_type IN ('category_view', 'card_view')
			   AND object_id <> ''
			 GROUP BY event_type, object_id
			 ORDER BY total DESC
			 LIMIT 20`,
		),
	])

	const totals = {}
	for (const row of statsRes.rows || []) totals[row.event_type] = Number(row.total) || 0

	const rawObjectStats = base.formatDbRows(objectRes.rows || [])
	const catIds = rawObjectStats.filter(r => r.event_type === 'category_view').map(r => r.object_id)
	const cardIds = rawObjectStats.filter(r => r.event_type === 'card_view').map(r => r.object_id)
	const [catNamesRes, cardNamesRes] = await Promise.all([
		catIds.length ? db.query(`SELECT id, name FROM ${T_CATEGORY} WHERE id = ANY($1)`, [catIds]) : Promise.resolve({ rows: [] }),
		cardIds.length ? db.query(`SELECT id, label FROM ${T_ITEM} WHERE id = ANY($1)`, [cardIds]) : Promise.resolve({ rows: [] }),
	])
	const catNameMap = new Map((catNamesRes.rows || []).map(r => [r.id, r.name]))
	const cardNameMap = new Map((cardNamesRes.rows || []).map(r => [r.id, r.label]))
	const objectStats = rawObjectStats.map(row => ({
		...row,
		object_name: row.event_type === 'category_view' ? catNameMap.get(row.object_id) || '' : cardNameMap.get(row.object_id) || '',
	}))

	return base.respSuccess({
		msg: '查询成功',
		data: {
			content: base.formatDbRows(contentRes.rows || [])[0] || {},
			totals,
			daily: base.formatDbRows(dailyRes.rows || []),
			playModes: base.formatDbRows(playRes.rows || []),
			objectStats,
		},
	})
})

/* ==========================================================================
 * 分发
 * ========================================================================== */

export default async (req, resp) => {
	base.req = req
	base.resp = resp
	const { method, action, table, query, body } = base.getReqInfo()

	try {
		const handler = routes[`${method}:${table}:${action}`]
		if (!handler) return base.respFailure({ msg: `图卡乐园模块未知操作: ${method} ${table || ''}/${action || ''}` })
		return await handler({ req, resp, query, body })
	} catch (error) {
		if (error instanceof CardsPayloadError) return base.respFailure({ msg: error.message })
		console.error('图卡乐园模块异常:', error)
		return base.respFailure({ msg: '图卡乐园服务暂时不可用，请稍后重试' })
	}
}
