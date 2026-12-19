import db from '#api_util/db.js'

const NOW_SQL = "(NOW() AT TIME ZONE 'Asia/Shanghai')"

const DEFAULT_NES_KEYMAP = {
	keysP1: {
		up: 'KeyW',
		down: 'KeyS',
		left: 'KeyA',
		right: 'KeyD',
		select: 'KeyV',
		start: 'KeyB',
		b: 'KeyJ',
		a: 'KeyK',
		y: 'KeyU',
		x: 'KeyI',
	},
	keysP2: {
		up: 'ArrowUp',
		down: 'ArrowDown',
		left: 'ArrowLeft',
		right: 'ArrowRight',
		select: 'Numpad8',
		start: 'Numpad9',
		b: 'Numpad2',
		a: 'Numpad3',
		y: 'Numpad5',
		x: 'Numpad6',
	},
}

let initialized = false

/**
 * 初始化怀旧游戏厅（FC）V1 核心 8 张表、约束、索引与 NES 平台种子
 * 仅由部署期迁移脚本 `scripts/migrate-db.mjs --apply` 调用，不进入普通请求路径。
 */
export async function ensure_fc_v1_db_async(client = db) {
	if (initialized && client === db) return

	// 1. 平台表 fc_platform
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_platform (
			id              VARCHAR(20) PRIMARY KEY,
			code            VARCHAR(32) NOT NULL UNIQUE,
			name            VARCHAR(64) NOT NULL,
			core_name       VARCHAR(64) NOT NULL,
			core_version    VARCHAR(32) NOT NULL DEFAULT '',
			default_keymap  JSONB NOT NULL DEFAULT '{}'::jsonb,
			sort            INTEGER NOT NULL DEFAULT 0,
			is_enabled      BOOLEAN NOT NULL DEFAULT true,
			insert_time     TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time     TIMESTAMP
		);
	`)

	await client.query(
		`INSERT INTO fc_platform (id, code, name, core_name, core_version, default_keymap, sort, is_enabled)
		 VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8)
		 ON CONFLICT (code) DO NOTHING`,
		['fcplat_nes_01', 'nes', 'FC 红白机', 'fceumm', 'v1.22.2', JSON.stringify(DEFAULT_NES_KEYMAP), 100, true],
	)

	// 2. 游戏主表 fc_game
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_game (
			id              VARCHAR(20) PRIMARY KEY,
			platform_id     VARCHAR(20) NOT NULL REFERENCES fc_platform(id),
			name            VARCHAR(120) NOT NULL,
			aliases         TEXT[] NOT NULL DEFAULT '{}'::text[],
			maker           VARCHAR(100) NOT NULL DEFAULT '',
			player_count    VARCHAR(32) NOT NULL DEFAULT '',
			release_date    VARCHAR(20) NOT NULL DEFAULT '',
			summary         VARCHAR(500) NOT NULL DEFAULT '',
			description     TEXT NOT NULL DEFAULT '',
			keymap_config   JSONB,
			keymap_desc     JSONB,
			featured_weight INTEGER NOT NULL DEFAULT 0,
			play_count      BIGINT NOT NULL DEFAULT 0,
			status          VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'offline')),
			sort            INTEGER NOT NULL DEFAULT 0,
			insert_time     TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time     TIMESTAMP,
			delete_time     TIMESTAMP
		);
	`)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_platform_status_sort ON fc_game (platform_id, status, sort DESC, insert_time DESC)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_featured ON fc_game (featured_weight DESC, sort DESC) WHERE delete_time IS NULL')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_aliases_gin ON fc_game USING GIN (aliases)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_delete_time ON fc_game (delete_time)')

	// 3. 分类表 fc_category（兼容旧表结构，增量补齐字段）
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_category (
			id          VARCHAR(20) PRIMARY KEY,
			name        VARCHAR(50) NOT NULL,
			slug        VARCHAR(64),
			description VARCHAR(255) NOT NULL DEFAULT '',
			sort        INTEGER NOT NULL DEFAULT 0,
			is_enabled  BOOLEAN NOT NULL DEFAULT true,
			insert_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time TIMESTAMP
		);
	`)
	await client.query('ALTER TABLE fc_category ADD COLUMN IF NOT EXISTS slug VARCHAR(64)')
	await client.query("ALTER TABLE fc_category ADD COLUMN IF NOT EXISTS description VARCHAR(255) NOT NULL DEFAULT ''")
	await client.query('ALTER TABLE fc_category ADD COLUMN IF NOT EXISTS is_enabled BOOLEAN NOT NULL DEFAULT true')
	await client.query(`ALTER TABLE fc_category ADD COLUMN IF NOT EXISTS insert_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}`)
	await client.query('ALTER TABLE fc_category ADD COLUMN IF NOT EXISTS update_time TIMESTAMP')
	await client.query("UPDATE fc_category SET slug = 'cat_' || id WHERE slug IS NULL OR TRIM(slug) = ''")
	await client.query('ALTER TABLE fc_category ALTER COLUMN slug SET NOT NULL')
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_category_slug ON fc_category (slug)')

	// 4. 游戏↔分类关联表 fc_game_category
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_game_category (
			game_id     VARCHAR(20) NOT NULL REFERENCES fc_game(id) ON DELETE CASCADE,
			category_id VARCHAR(20) NOT NULL REFERENCES fc_category(id) ON DELETE CASCADE,
			PRIMARY KEY (game_id, category_id)
		);
	`)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_category_cat ON fc_game_category (category_id)')

	// 5. 标签表 fc_tag（兼容旧表结构，增量补齐字段）
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_tag (
			id          VARCHAR(20) PRIMARY KEY,
			name        VARCHAR(50) NOT NULL,
			slug        VARCHAR(64),
			description VARCHAR(255) NOT NULL DEFAULT '',
			sort        INTEGER NOT NULL DEFAULT 0,
			is_enabled  BOOLEAN NOT NULL DEFAULT true,
			insert_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time TIMESTAMP
		);
	`)
	await client.query('ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS slug VARCHAR(64)')
	await client.query("ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS description VARCHAR(255) NOT NULL DEFAULT ''")
	await client.query('ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS sort INTEGER NOT NULL DEFAULT 0')
	await client.query('ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS is_enabled BOOLEAN NOT NULL DEFAULT true')
	await client.query(`ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS insert_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}`)
	await client.query('ALTER TABLE fc_tag ADD COLUMN IF NOT EXISTS update_time TIMESTAMP')
	await client.query("UPDATE fc_tag SET slug = 'tag_' || id WHERE slug IS NULL OR TRIM(slug) = ''")
	await client.query('ALTER TABLE fc_tag ALTER COLUMN slug SET NOT NULL')
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_tag_slug ON fc_tag (slug)')

	// 6. 游戏↔标签关联表 fc_game_tag
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_game_tag (
			game_id VARCHAR(20) NOT NULL REFERENCES fc_game(id) ON DELETE CASCADE,
			tag_id  VARCHAR(20) NOT NULL REFERENCES fc_tag(id) ON DELETE CASCADE,
			PRIMARY KEY (game_id, tag_id)
		);
	`)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_tag_tag ON fc_game_tag (tag_id)')

	// 7. 统一资源资产表 fc_asset（不存 game_id，与业务关联解耦）
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_asset (
			id               VARCHAR(20) PRIMARY KEY,
			asset_type       VARCHAR(24) NOT NULL CHECK (asset_type IN ('rom', 'cover', 'screenshot')),
			platform_code    VARCHAR(32) NOT NULL DEFAULT '',
			storage_provider VARCHAR(24) NOT NULL DEFAULT 'qiniu',
			bucket           VARCHAR(32) NOT NULL DEFAULT 'cdn',
			storage_key      VARCHAR(255) NOT NULL UNIQUE,
			url              VARCHAR(500) NOT NULL,
			original_name    VARCHAR(255) NOT NULL DEFAULT '',
			extension        VARCHAR(20) NOT NULL DEFAULT '',
			mime_type        VARCHAR(100) NOT NULL DEFAULT '',
			file_size        BIGINT NOT NULL DEFAULT 0,
			sha256           VARCHAR(64),
			metadata         JSONB NOT NULL DEFAULT '{}'::jsonb,
			status           VARCHAR(24) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending_delete', 'deleted')),
			insert_time      TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			delete_time      TIMESTAMP
		);
	`)
	await client.query(
		"CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_asset_sha256_scope ON fc_asset (asset_type, platform_code, sha256) WHERE sha256 IS NOT NULL AND sha256 <> '' AND status <> 'deleted'",
	)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_asset_status_type ON fc_asset (status, asset_type)')

	// 8. 游戏↔资源关联表 fc_game_asset
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_game_asset (
			id            VARCHAR(20) PRIMARY KEY,
			game_id       VARCHAR(20) NOT NULL REFERENCES fc_game(id) ON DELETE CASCADE,
			asset_id      VARCHAR(20) NOT NULL REFERENCES fc_asset(id) ON DELETE RESTRICT,
			usage         VARCHAR(24) NOT NULL CHECK (usage IN ('rom', 'cover', 'screenshot')),
			version_label VARCHAR(80) NOT NULL DEFAULT '',
			is_default    BOOLEAN NOT NULL DEFAULT false,
			sort          INTEGER NOT NULL DEFAULT 0,
			config        JSONB NOT NULL DEFAULT '{}'::jsonb,
			insert_time   TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_game_asset_unique ON fc_game_asset (game_id, asset_id, usage)')
	await client.query(
		"CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_game_asset_default ON fc_game_asset (game_id, usage) WHERE is_default = true AND usage IN ('rom', 'cover')",
	)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_asset_game ON fc_game_asset (game_id, usage, sort)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_game_asset_asset ON fc_game_asset (asset_id)')

	if (client === db) initialized = true
}
