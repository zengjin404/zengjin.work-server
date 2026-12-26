import db from '#api_util/db.js'

const NOW_SQL = "(NOW() AT TIME ZONE 'Asia/Shanghai')"

const V2_TABLES = [
	'fc_user_favorite',
	'fc_user_history',
	'fc_user_setting',
	'fc_user_save',
	'fc_play_session',
	'fc_stats_daily',
]

let initializedV2 = false

/**
 * 为表启用 RLS 并收回公开角色权限（兼容无 Supabase anon/authenticated 角色的原生 PostgreSQL）
 */
async function secure_table_rls_async(client, tableName) {
	await client.query(`ALTER TABLE public.${tableName} ENABLE ROW LEVEL SECURITY`)
	await client.query(`
		DO $$
		BEGIN
			REVOKE ALL ON public.${tableName} FROM PUBLIC;
			IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
				EXECUTE 'REVOKE ALL ON public.${tableName} FROM anon';
			END IF;
			IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
				EXECUTE 'REVOKE ALL ON public.${tableName} FROM authenticated';
			END IF;
		END $$;
	`)
}

/**
 * 初始化怀旧游戏厅（FC）V2 表：用户云同步（收藏/历史/设置/云存档）与后台数据分析
 * 仅由部署期迁移脚本 `scripts/migrate-db.mjs --apply` 调用，不进入普通 API 请求路径。
 */
export async function ensure_fc_v2_db_async(client = db) {
	if (initializedV2 && client === db) return

	// 1. 用户收藏 fc_user_favorite
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_user_favorite (
			id           VARCHAR(20) PRIMARY KEY,
			user_id      VARCHAR(40) NOT NULL,
			game_id      VARCHAR(20) NOT NULL REFERENCES fc_game(id) ON DELETE CASCADE,
			favorited_at TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			insert_time  TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_user_favorite_pair ON fc_user_favorite (user_id, game_id)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_user_favorite_user_time ON fc_user_favorite (user_id, favorited_at DESC)')

	// 2. 用户最近游玩历史 fc_user_history
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_user_history (
			id                 VARCHAR(20) PRIMARY KEY,
			user_id            VARCHAR(40) NOT NULL,
			game_id            VARCHAR(20) NOT NULL REFERENCES fc_game(id) ON DELETE CASCADE,
			rom_id             VARCHAR(20) NOT NULL DEFAULT '',
			rom_label          VARCHAR(80) NOT NULL DEFAULT '',
			play_count         INTEGER NOT NULL DEFAULT 1,
			total_duration_sec INTEGER NOT NULL DEFAULT 0,
			last_played_at     TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			insert_time        TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time        TIMESTAMP
		);
	`)
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_user_history_pair ON fc_user_history (user_id, game_id)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_user_history_user_time ON fc_user_history (user_id, last_played_at DESC)')

	// 3. 用户播放器设置 fc_user_setting
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_user_setting (
			user_id     VARCHAR(40) PRIMARY KEY,
			settings    JSONB NOT NULL DEFAULT '{}'::jsonb,
			insert_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time TIMESTAMP
		);
	`)

	// 4. 用户云存档 fc_user_save（二进制对象存七牛 zengjin-file 桶 fc_saves/ 前缀）
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_user_save (
			id                VARCHAR(20) PRIMARY KEY,
			user_id           VARCHAR(40) NOT NULL,
			save_key          VARCHAR(200) NOT NULL,
			platform_code     VARCHAR(32) NOT NULL DEFAULT 'nes',
			game_id           VARCHAR(20) NOT NULL,
			rom_checksum      VARCHAR(80) NOT NULL DEFAULT 'default',
			core_name         VARCHAR(64) NOT NULL DEFAULT 'fceumm',
			core_version      VARCHAR(32) NOT NULL DEFAULT 'v1.22.2',
			save_type         VARCHAR(16) NOT NULL CHECK (save_type IN ('state', 'auto', 'sram')),
			slot_index        SMALLINT NOT NULL DEFAULT 1,
			storage_bucket    VARCHAR(32) NOT NULL DEFAULT 'file',
			storage_key       VARCHAR(300) NOT NULL,
			thumb_key         VARCHAR(300) NOT NULL DEFAULT '',
			file_size         BIGINT NOT NULL DEFAULT 0,
			thumb_size        BIGINT NOT NULL DEFAULT 0,
			sha256            VARCHAR(64) NOT NULL DEFAULT '',
			client_updated_at BIGINT NOT NULL DEFAULT 0,
			insert_time       TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			update_time       TIMESTAMP
		);
	`)
	await client.query('CREATE UNIQUE INDEX IF NOT EXISTS uidx_fc_user_save_key ON fc_user_save (user_id, save_key)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_user_save_user_game ON fc_user_save (user_id, game_id, update_time DESC)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_user_save_storage_key ON fc_user_save (storage_key)')

	// 5. 游玩会话明细 fc_play_session（用于时长、活跃玩家与时段分析）
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_play_session (
			id            VARCHAR(20) PRIMARY KEY,
			request_id    VARCHAR(64) NOT NULL UNIQUE,
			user_id       VARCHAR(40),
			visitor_id    VARCHAR(64) NOT NULL DEFAULT '',
			game_id       VARCHAR(20) NOT NULL,
			rom_id        VARCHAR(20) NOT NULL DEFAULT '',
			platform_code VARCHAR(32) NOT NULL DEFAULT 'nes',
			duration_sec  INTEGER NOT NULL DEFAULT 0,
			save_count    INTEGER NOT NULL DEFAULT 0,
			device_type   VARCHAR(16) NOT NULL DEFAULT 'pc',
			started_at    TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			ended_at      TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			insert_time   TIMESTAMP NOT NULL DEFAULT ${NOW_SQL}
		);
	`)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_play_session_started ON fc_play_session (started_at DESC)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_play_session_game ON fc_play_session (game_id, started_at DESC)')
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_play_session_user ON fc_play_session (user_id, started_at DESC) WHERE user_id IS NOT NULL')

	// 6. 按日统计聚合 fc_stats_daily
	await client.query(`
		CREATE TABLE IF NOT EXISTS fc_stats_daily (
			stat_date   DATE NOT NULL,
			event_type  VARCHAR(32) NOT NULL,
			object_id   VARCHAR(64) NOT NULL DEFAULT '',
			count       BIGINT NOT NULL DEFAULT 0,
			extra_num   BIGINT NOT NULL DEFAULT 0,
			update_time TIMESTAMP NOT NULL DEFAULT ${NOW_SQL},
			PRIMARY KEY (stat_date, event_type, object_id)
		);
	`)
	await client.query('CREATE INDEX IF NOT EXISTS idx_fc_stats_daily_type_date ON fc_stats_daily (event_type, stat_date DESC)')

	for (const tableName of V2_TABLES) {
		await secure_table_rls_async(client, tableName)
	}

	if (client === db) initializedV2 = true
}
