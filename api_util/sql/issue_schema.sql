-- 用户问题系统（ISSUE-02）
-- 权威执行入口：api_util/schema_migrations.js → ensure_issue_db_async()
-- 本文件为结构对照与灾备审计用，生产迁移请用 npm run db:migrate

CREATE TABLE IF NOT EXISTS user_issue (
	id                 VARCHAR(24) PRIMARY KEY,
	user_id            VARCHAR(40),
	guest_token_hash   VARCHAR(64),
	type               VARCHAR(20) NOT NULL DEFAULT 'other',
	title              VARCHAR(120) NOT NULL DEFAULT '',
	content            TEXT NOT NULL,
	app_code           VARCHAR(40) NOT NULL DEFAULT 'unknown',
	page_url           TEXT NOT NULL DEFAULT '',
	client_meta        JSONB NOT NULL DEFAULT '{}'::jsonb,
	contact_type       VARCHAR(10) NOT NULL DEFAULT 'none',
	contact_value      TEXT NOT NULL DEFAULT '',
	status             VARCHAR(20) NOT NULL DEFAULT 'pending',
	priority           VARCHAR(10) NOT NULL DEFAULT 'normal',
	handled_by         VARCHAR(40) NOT NULL DEFAULT '',
	handled_at         TIMESTAMP,
	last_message_at    TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai'),
	created_at         TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai'),
	updated_at         TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai'),
	CONSTRAINT user_issue_identity_check CHECK (
		(user_id IS NOT NULL AND guest_token_hash IS NULL)
		OR (user_id IS NULL AND guest_token_hash IS NOT NULL)
	)
);
CREATE INDEX IF NOT EXISTS idx_user_issue_user_time ON user_issue (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_issue_app_time ON user_issue (app_code, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_issue_status_time ON user_issue (status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_issue_type_time ON user_issue (type, created_at DESC);

CREATE TABLE IF NOT EXISTS user_issue_message (
	id          VARCHAR(24) PRIMARY KEY,
	issue_id VARCHAR(24) NOT NULL REFERENCES user_issue(id) ON DELETE CASCADE,
	sender_type VARCHAR(10) NOT NULL,
	sender_id   VARCHAR(40) NOT NULL DEFAULT '',
	content     TEXT NOT NULL,
	is_internal BOOLEAN NOT NULL DEFAULT false,
	created_at  TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
);
CREATE INDEX IF NOT EXISTS idx_user_issue_message_issue ON user_issue_message (issue_id, created_at ASC);

CREATE TABLE IF NOT EXISTS user_issue_upload_session (
	id                 VARCHAR(24) PRIMARY KEY,
	user_id            VARCHAR(40),
	guest_token_hash   VARCHAR(64),
	upload_token_hash  VARCHAR(64) NOT NULL,
	storage_key        VARCHAR(500) NOT NULL,
	expected_count     INTEGER NOT NULL DEFAULT 1,
	uploaded_count     INTEGER NOT NULL DEFAULT 0,
	status             VARCHAR(20) NOT NULL DEFAULT 'pending',
	expires_at         TIMESTAMP NOT NULL,
	created_at         TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
);
CREATE INDEX IF NOT EXISTS idx_user_issue_upload_expires ON user_issue_upload_session (expires_at);
CREATE INDEX IF NOT EXISTS idx_user_issue_upload_owner ON user_issue_upload_session (user_id, guest_token_hash);

CREATE TABLE IF NOT EXISTS user_issue_attachment (
	id                VARCHAR(24) PRIMARY KEY,
	issue_id       VARCHAR(24) REFERENCES user_issue(id) ON DELETE CASCADE,
	upload_session_id VARCHAR(24) NOT NULL REFERENCES user_issue_upload_session(id) ON DELETE CASCADE,
	storage_key       VARCHAR(500) NOT NULL,
	original_name     VARCHAR(255) NOT NULL DEFAULT '',
	mime_type         VARCHAR(100) NOT NULL DEFAULT '',
	file_size         INTEGER NOT NULL DEFAULT 0,
	width             INTEGER,
	height            INTEGER,
	status            VARCHAR(20) NOT NULL DEFAULT 'pending',
	created_at        TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
);
CREATE INDEX IF NOT EXISTS idx_user_issue_attachment_issue ON user_issue_attachment (issue_id);
CREATE INDEX IF NOT EXISTS idx_user_issue_attachment_session ON user_issue_attachment (upload_session_id);

CREATE TABLE IF NOT EXISTS user_issue_event (
	id          VARCHAR(24) PRIMARY KEY,
	issue_id VARCHAR(24) NOT NULL REFERENCES user_issue(id) ON DELETE CASCADE,
	actor_type  VARCHAR(10) NOT NULL DEFAULT '',
	actor_id    VARCHAR(40) NOT NULL DEFAULT '',
	event_type  VARCHAR(40) NOT NULL,
	old_value   TEXT NOT NULL DEFAULT '',
	new_value   TEXT NOT NULL DEFAULT '',
	description TEXT NOT NULL DEFAULT '',
	created_at  TIMESTAMP NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Shanghai')
);
CREATE INDEX IF NOT EXISTS idx_user_issue_event_issue ON user_issue_event (issue_id, created_at ASC);

ALTER TABLE admin_notification ADD COLUMN IF NOT EXISTS issue_id VARCHAR(24);
CREATE INDEX IF NOT EXISTS idx_admin_notification_issue ON admin_notification (issue_id);

ALTER TABLE user_issue ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_issue_message ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_issue_attachment ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_issue_upload_session ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_issue_event ENABLE ROW LEVEL SECURITY;
ALTER TABLE base_user ENABLE ROW LEVEL SECURITY;
ALTER TABLE base_user_session ENABLE ROW LEVEL SECURITY;
