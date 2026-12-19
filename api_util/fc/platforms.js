import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_rows, sanitize_id, sanitize_int, sanitize_json_obj, sanitize_text } from './common.js'

export async function get_public_platforms_async() {
	const { rows } = await db.query(
		`SELECT id, code, name, core_name, core_version, default_keymap, sort
		 FROM fc_platform
		 WHERE is_enabled = true
		 ORDER BY sort DESC, id ASC`,
	)
	return format_rows(rows)
}

export async function admin_list_platforms_async() {
	const { rows } = await db.query(
		`SELECT id, code, name, core_name, core_version, default_keymap, sort, is_enabled, insert_time, update_time
		 FROM fc_platform
		 ORDER BY sort DESC, id ASC`,
	)
	return format_rows(rows)
}

export async function admin_update_platform_async(body = {}) {
	const id = sanitize_id(body.id, 'platformId')
	const { rows } = await db.query('SELECT * FROM fc_platform WHERE id = $1', [id])
	if (!rows.length) throw new FcError('平台不存在')
	const old = rows[0]

	const name = body.name !== undefined ? sanitize_text(body.name, 64, { required: true, label: '平台名称' }) : old.name
	const coreName = body.core_name !== undefined ? sanitize_text(body.core_name, 64, { required: true, label: '核心名称' }) : old.core_name
	const coreVersion = body.core_version !== undefined ? sanitize_text(body.core_version, 32, { label: '核心版本' }) : old.core_version
	const defaultKeymap = body.default_keymap !== undefined ? sanitize_json_obj(body.default_keymap, { allowNull: false, label: '默认键位' }) : old.default_keymap
	const sort = body.sort !== undefined ? sanitize_int(body.sort, { defaultVal: 0, label: '排序' }) : old.sort
	const isEnabled = body.is_enabled !== undefined ? Boolean(body.is_enabled) : old.is_enabled

	await db.query(
		`UPDATE fc_platform
		 SET name = $1, core_name = $2, core_version = $3, default_keymap = $4::jsonb, sort = $5, is_enabled = $6, update_time = ${NOW_SQL}
		 WHERE id = $7`,
		[name, coreName, coreVersion, JSON.stringify(defaultKeymap), sort, isEnabled, id],
	)
	return { id }
}
