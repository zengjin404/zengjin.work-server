import db from '#api_util/db.js'

import {
	DEFAULT_MAX_UNCLAIMED_SITES,
	DEFAULT_RETENTION_DAYS,
	MAIN_SITE_ALIAS,
	MAIN_SITE_DOMAIN,
	MAIN_SITE_KEY,
	PULSE_TABLES,
	T_DAILY_STAT,
	T_DEVICE,
	T_IDENTITY,
	T_NOTE,
	T_SESSION,
	T_SETTING,
	T_SITE,
	T_TAG,
	T_VISIT,
	T_VISITOR,
} from './constants.js'

let initialized = false

/**
 * 初始化访客中心（Pulse）全部数据库表、索引、RLS 与默认配置
 * 仅由部署期迁移脚本 `scripts/migrate-db.mjs --apply` 调用，不进入普通请求路径。
 */
export async function ensure_pulse_db_async(client = db) {
	if (initialized && client === db) return

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_SITE} (
			id               VARCHAR(32) PRIMARY KEY,
			domain           VARCHAR(255) NOT NULL UNIQUE,
			alias_name       VARCHAR(100) NOT NULL DEFAULT '',
			site_key         VARCHAR(64) NOT NULL UNIQUE,
			status           VARCHAR(20) NOT NULL DEFAULT 'unclaimed',
			allowed_origins  JSONB NOT NULL DEFAULT '[]'::jsonb,
			default_sub_app  VARCHAR(64) NOT NULL DEFAULT '__root__',
			collect_config   JSONB NOT NULL DEFAULT '{}'::jsonb,
			total_visits     BIGINT NOT NULL DEFAULT 0,
			last_active_at   TIMESTAMPTZ,
			last_sdk_version VARCHAR(32) NOT NULL DEFAULT '',
			created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_VISIT} (
			id                   VARCHAR(32) PRIMARY KEY,
			site_id              VARCHAR(32) NOT NULL,
			domain               VARCHAR(255) NOT NULL,
			protocol             VARCHAR(16) NOT NULL DEFAULT 'https',
			sub_app              VARCHAR(64) NOT NULL DEFAULT '__root__',
			path                 VARCHAR(512) NOT NULL DEFAULT '/',
			query                VARCHAR(1024) NOT NULL DEFAULT '',
			referrer             VARCHAR(1024) NOT NULL DEFAULT '',
			ref_domain           VARCHAR(255) NOT NULL DEFAULT '',
			vid                  VARCHAR(64) NOT NULL,
			did                  VARCHAR(64) NOT NULL DEFAULT '',
			sid                  VARCHAR(64) NOT NULL DEFAULT '',
			uid                  VARCHAR(40),
			username_snapshot    VARCHAR(64) NOT NULL DEFAULT '',
			fp                   VARCHAR(64) NOT NULL DEFAULT '',
			hw_fp                VARCHAR(64) NOT NULL DEFAULT '',
			fp_version           VARCHAR(16) NOT NULL DEFAULT 'v1',
			ip                   VARCHAR(64) NOT NULL DEFAULT '',
			ip_prefix            VARCHAR(64) NOT NULL DEFAULT '',
			ip_source            VARCHAR(40) NOT NULL DEFAULT '',
			ip_region            VARCHAR(120) NOT NULL DEFAULT '未知',
			ua                   TEXT NOT NULL DEFAULT '',
			browser              VARCHAR(64) NOT NULL DEFAULT 'unknown',
			browser_version      VARCHAR(32) NOT NULL DEFAULT '',
			os                   VARCHAR(64) NOT NULL DEFAULT 'unknown',
			os_version           VARCHAR(32) NOT NULL DEFAULT '',
			device_type          VARCHAR(24) NOT NULL DEFAULT 'desktop',
			screen               VARCHAR(32) NOT NULL DEFAULT '',
			dpr                  NUMERIC(5,2) NOT NULL DEFAULT 1,
			language             VARCHAR(32) NOT NULL DEFAULT '',
			timezone             VARCHAR(64) NOT NULL DEFAULT '',
			gpu_renderer         VARCHAR(255) NOT NULL DEFAULT '',
			hardware_concurrency SMALLINT NOT NULL DEFAULT 0,
			device_memory        NUMERIC(6,2) NOT NULL DEFAULT 0,
			network_type         VARCHAR(32) NOT NULL DEFAULT '',
			geo_lat              DOUBLE PRECISION,
			geo_lng              DOUBLE PRECISION,
			geo_accuracy         DOUBLE PRECISION,
			geo_source           VARCHAR(32) NOT NULL DEFAULT '',
			created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			received_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			visible_ms           INTEGER NOT NULL DEFAULT 0,
			active_ms            INTEGER NOT NULL DEFAULT 0,
			duration_ms          INTEGER NOT NULL DEFAULT 0,
			scroll_pct           SMALLINT NOT NULL DEFAULT 0,
			clicks               INTEGER NOT NULL DEFAULT 0,
			page_status          VARCHAR(24) NOT NULL DEFAULT 'active',
			is_bot               BOOLEAN NOT NULL DEFAULT false,
			bot_type             VARCHAR(32) NOT NULL DEFAULT 'none',
			risk_score           SMALLINT NOT NULL DEFAULT 0,
			extra_json           JSONB NOT NULL DEFAULT '{}'::jsonb
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_domain_time ON ${T_VISIT}(domain, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_site_time ON ${T_VISIT}(site_id, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_ip_time ON ${T_VISIT}(ip, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_ip_prefix_time ON ${T_VISIT}(ip_prefix, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_vid_time ON ${T_VISIT}(vid, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_did_time ON ${T_VISIT}(did, created_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_fp_time ON ${T_VISIT}(fp, created_at DESC) WHERE fp <> ''`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_sid ON ${T_VISIT}(sid)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pv_uid_time ON ${T_VISIT}(uid, created_at DESC) WHERE uid IS NOT NULL`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_VISITOR} (
			id             VARCHAR(32) PRIMARY KEY,
			vid            VARCHAR(64) NOT NULL UNIQUE,
			first_seen     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			last_seen      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			visit_count    INTEGER NOT NULL DEFAULT 1,
			site_count     INTEGER NOT NULL DEFAULT 1,
			primary_site   VARCHAR(255) NOT NULL DEFAULT '',
			first_referrer VARCHAR(255) NOT NULL DEFAULT '',
			last_referrer  VARCHAR(255) NOT NULL DEFAULT '',
			first_ip       VARCHAR(64) NOT NULL DEFAULT '',
			last_ip        VARCHAR(64) NOT NULL DEFAULT '',
			first_region   VARCHAR(120) NOT NULL DEFAULT '未知',
			last_region    VARCHAR(120) NOT NULL DEFAULT '未知',
			first_uid      VARCHAR(40),
			last_uid       VARCHAR(40),
			profile_json   JSONB NOT NULL DEFAULT '{}'::jsonb,
			created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pvr_last_seen ON ${T_VISITOR}(last_seen DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pvr_last_uid ON ${T_VISITOR}(last_uid) WHERE last_uid IS NOT NULL`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_DEVICE} (
			id              VARCHAR(32) PRIMARY KEY,
			did             VARCHAR(64) NOT NULL UNIQUE,
			fp              VARCHAR(64) NOT NULL DEFAULT '',
			hw_fp           VARCHAR(64) NOT NULL DEFAULT '',
			fp_version      VARCHAR(16) NOT NULL DEFAULT 'v1',
			browser         VARCHAR(64) NOT NULL DEFAULT 'unknown',
			browser_version VARCHAR(32) NOT NULL DEFAULT '',
			os              VARCHAR(64) NOT NULL DEFAULT 'unknown',
			os_version      VARCHAR(32) NOT NULL DEFAULT '',
			device_type     VARCHAR(24) NOT NULL DEFAULT 'desktop',
			screen          VARCHAR(32) NOT NULL DEFAULT '',
			gpu_renderer    VARCHAR(255) NOT NULL DEFAULT '',
			language        VARCHAR(32) NOT NULL DEFAULT '',
			timezone        VARCHAR(64) NOT NULL DEFAULT '',
			first_seen      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			last_seen       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			profile_json    JSONB NOT NULL DEFAULT '{}'::jsonb,
			created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pd_fp ON ${T_DEVICE}(fp) WHERE fp <> ''`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pd_hw_fp ON ${T_DEVICE}(hw_fp) WHERE hw_fp <> ''`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_SESSION} (
			id           VARCHAR(32) PRIMARY KEY,
			sid          VARCHAR(64) NOT NULL UNIQUE,
			vid          VARCHAR(64) NOT NULL,
			did          VARCHAR(64) NOT NULL DEFAULT '',
			site_id      VARCHAR(32) NOT NULL,
			uid          VARCHAR(40),
			started_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			ended_at     TIMESTAMPTZ,
			visit_count  INTEGER NOT NULL DEFAULT 1,
			active_ms    INTEGER NOT NULL DEFAULT 0,
			entry_path   VARCHAR(512) NOT NULL DEFAULT '/',
			exit_path    VARCHAR(512) NOT NULL DEFAULT '/',
			referrer     VARCHAR(1024) NOT NULL DEFAULT '',
			created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_ps_vid_time ON ${T_SESSION}(vid, last_seen_at DESC)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_ps_open ON ${T_SESSION}(last_seen_at) WHERE ended_at IS NULL`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_IDENTITY} (
			id                VARCHAR(32) PRIMARY KEY,
			uid               VARCHAR(40) NOT NULL,
			username_snapshot VARCHAR(64) NOT NULL DEFAULT '',
			feature_type      VARCHAR(24) NOT NULL,
			feature_value     VARCHAR(128) NOT NULL,
			confidence        NUMERIC(4,2) NOT NULL DEFAULT 1.00,
			evidence          VARCHAR(64) NOT NULL DEFAULT 'authenticated',
			status            VARCHAR(20) NOT NULL DEFAULT 'confirmed',
			hit_count         INTEGER NOT NULL DEFAULT 1,
			first_seen        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			last_seen         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			source            VARCHAR(20) NOT NULL DEFAULT 'auth',
			created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			UNIQUE (uid, feature_type, feature_value)
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pi_feature ON ${T_IDENTITY}(feature_type, feature_value)`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_TAG} (
			id                 VARCHAR(32) PRIMARY KEY,
			target_type        VARCHAR(24) NOT NULL,
			target_value       VARCHAR(255) NOT NULL,
			tag_name           VARCHAR(64) NOT NULL,
			tag_color          VARCHAR(32) NOT NULL DEFAULT '#2563eb',
			is_exclude         BOOLEAN NOT NULL DEFAULT false,
			is_watch           BOOLEAN NOT NULL DEFAULT false,
			webhook_url        VARCHAR(512) NOT NULL DEFAULT '',
			cooldown_sec       INTEGER NOT NULL DEFAULT 300,
			source             VARCHAR(20) NOT NULL DEFAULT 'manual',
			confidence         NUMERIC(4,2) NOT NULL DEFAULT 1.00,
			rule_name          VARCHAR(64) NOT NULL DEFAULT '',
			evidence           TEXT NOT NULL DEFAULT '',
			remark             TEXT NOT NULL DEFAULT '',
			hit_count          INTEGER NOT NULL DEFAULT 0,
			last_hit_at        TIMESTAMPTZ,
			last_notified_at   TIMESTAMPTZ,
			last_notify_status VARCHAR(24) NOT NULL DEFAULT '',
			last_notify_error  TEXT NOT NULL DEFAULT '',
			created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			UNIQUE (target_type, target_value, tag_name)
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pt_target ON ${T_TAG}(target_type, target_value)`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pt_watch ON ${T_TAG}(is_watch) WHERE is_watch = true`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_NOTE} (
			id           VARCHAR(32) PRIMARY KEY,
			target_type  VARCHAR(24) NOT NULL,
			target_value VARCHAR(255) NOT NULL,
			content      TEXT NOT NULL,
			created_by   VARCHAR(64) NOT NULL DEFAULT 'admin',
			created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pn_target ON ${T_NOTE}(target_type, target_value, created_at DESC)`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_DAILY_STAT} (
			id                 VARCHAR(32) PRIMARY KEY,
			stat_date          DATE NOT NULL,
			domain             VARCHAR(255) NOT NULL,
			site_id            VARCHAR(32) NOT NULL,
			sub_app            VARCHAR(64) NOT NULL DEFAULT '__root__',
			pv                 INTEGER NOT NULL DEFAULT 0,
			uv_vid             INTEGER NOT NULL DEFAULT 0,
			uv_did             INTEGER NOT NULL DEFAULT 0,
			uv_fp              INTEGER NOT NULL DEFAULT 0,
			uv_ip              INTEGER NOT NULL DEFAULT 0,
			uv_uid             INTEGER NOT NULL DEFAULT 0,
			avg_active_ms      INTEGER NOT NULL DEFAULT 0,
			total_active_ms    BIGINT NOT NULL DEFAULT 0,
			bot_pv             INTEGER NOT NULL DEFAULT 0,
			new_visitors       INTEGER NOT NULL DEFAULT 0,
			returning_visitors INTEGER NOT NULL DEFAULT 0,
			source_json        JSONB NOT NULL DEFAULT '{}'::jsonb,
			region_json        JSONB NOT NULL DEFAULT '{}'::jsonb,
			hourly_json        JSONB NOT NULL DEFAULT '{}'::jsonb,
			created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			UNIQUE (stat_date, domain, sub_app)
		);
	`)
	await client.query(`CREATE INDEX IF NOT EXISTS idx_pds_date ON ${T_DAILY_STAT}(stat_date DESC)`)

	await client.query(`
		CREATE TABLE IF NOT EXISTS ${T_SETTING} (
			key        VARCHAR(64) PRIMARY KEY,
			value      JSONB NOT NULL DEFAULT '{}'::jsonb,
			updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
		);
	`)

	// 默认主站与默认配置
	await client.query(
		`INSERT INTO ${T_SITE} (id, domain, alias_name, site_key, status, allowed_origins, default_sub_app)
		 VALUES ($1, $2, $3, $4, 'claimed', '[]'::jsonb, '__root__')
		 ON CONFLICT (domain) DO NOTHING`,
		['pulse_site_main', MAIN_SITE_DOMAIN, MAIN_SITE_ALIAS, MAIN_SITE_KEY],
	)

	await client.query(
		`INSERT INTO ${T_SETTING} (key, value)
		 VALUES
			('visit_retention_days', $1::jsonb),
			('max_unclaimed_sites', $2::jsonb),
			('default_webhook_url', '""'::jsonb)
		 ON CONFLICT (key) DO NOTHING`,
		[JSON.stringify(DEFAULT_RETENTION_DAYS), JSON.stringify(DEFAULT_MAX_UNCLAIMED_SITES)],
	)

	// Supabase PostgREST 安全隔离：启用 RLS（服务端连接绕过）
	for (const table of PULSE_TABLES) {
		await client.query(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY`)
	}

	if (client === db) initialized = true
}
