/**
 * 访客中心（Pulse）全局常量与约束
 */

export const T_SITE = 'pulse_site'
export const T_VISIT = 'pulse_visit'
export const T_VISITOR = 'pulse_visitor'
export const T_DEVICE = 'pulse_device'
export const T_SESSION = 'pulse_session'
export const T_IDENTITY = 'pulse_identity'
export const T_TAG = 'pulse_tag'
export const T_NOTE = 'pulse_note'
export const T_DAILY_STAT = 'pulse_daily_stat'
export const T_SETTING = 'pulse_setting'

export const PULSE_TABLES = [T_SITE, T_VISIT, T_VISITOR, T_DEVICE, T_SESSION, T_IDENTITY, T_TAG, T_NOTE, T_DAILY_STAT, T_SETTING]

export const SITE_STATUSES = ['unclaimed', 'claimed', 'blocked', 'disabled']
export const TARGET_TYPES = ['uid', 'vid', 'did', 'fp', 'hw_fp', 'ip', 'ip_prefix', 'domain']
export const FEATURE_TYPES = ['vid', 'did', 'fp', 'hw_fp', 'ip', 'ip_prefix']
export const IDENTITY_STATUSES = ['confirmed', 'suspected', 'rejected']
export const IDENTITY_EVIDENCES = ['authenticated', 'same_visitor', 'same_device', 'fingerprint_match', 'network_match', 'manual']

export const EVENT_TYPES = ['enter', 'leave', 'heartbeat', 'track']
export const PAGE_STATUSES = ['active', 'hidden', 'closed', 'route_change']

export const SENSITIVE_QUERY_KEYS = new Set([
	'token',
	'access_token',
	'refresh_token',
	'key',
	'secret',
	'password',
	'pwd',
	'auth',
	'authorization',
	'sign',
	'signature',
	'ticket',
	'session',
	'code',
])

export const MAX_PAYLOAD_BYTES = 16 * 1024
export const MAX_EVENTS_PER_BATCH = 30
export const MAX_EXTRA_JSON_BYTES = 2048
export const MAX_QUERY_LIMIT = 200
export const MAX_TIME_RANGE_DAYS = 366
export const SESSION_TIMEOUT_MS = 30 * 60 * 1000
export const DEFAULT_RETENTION_DAYS = 180
export const DEFAULT_MAX_UNCLAIMED_SITES = 50
export const CLEANUP_BATCH_SIZE = 5000
export const CLEANUP_MAX_BATCHES = 10

export const MAIN_SITE_KEY = 'zengjin'
export const MAIN_SITE_DOMAIN = 'zengjin.work'
export const MAIN_SITE_ALIAS = '增进工坊'
export const MAIN_SITE_ALIAS_DOMAINS = ['www.zengjin.work', '567080.xyz', 'www.567080.xyz']

export const VISIT_SORT_FIELDS = new Set(['created_at', 'visible_ms', 'active_ms', 'scroll_pct', 'clicks', 'risk_score'])
export const MAX_EVENTS_PER_VISIT = 30
export const MAX_EXPORT_ROWS = 2000
