import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_rows, sanitize_id, sanitize_int, sanitize_slug, sanitize_text, with_tx_async } from './common.js'

export async function get_public_tags_async() {
	const { rows } = await db.query(
		`SELECT id, name, slug, description, sort
		 FROM fc_tag
		 WHERE is_enabled = true
		 ORDER BY sort DESC, id ASC`,
	)
	return format_rows(rows)
}

export async function admin_list_tags_async() {
	const { rows } = await db.query(
		`SELECT t.id, t.name, t.slug, t.description, t.sort, t.is_enabled, t.insert_time, t.update_time,
		        COUNT(g.id)::int AS game_count
		 FROM fc_tag t
		 LEFT JOIN fc_game_tag gt ON gt.tag_id = t.id
		 LEFT JOIN fc_game g ON gt.game_id = g.id AND g.delete_time IS NULL
		 GROUP BY t.id
		 ORDER BY t.sort DESC, t.id ASC`,
	)
	return format_rows(rows)
}

export async function admin_insert_tag_async(body = {}) {
	const name = sanitize_text(body.name, 50, { required: true, label: '标签名称' })
	const newId = base.getId()
	const slug = sanitize_slug(body.slug, `tag-${newId}`)
	const description = sanitize_text(body.description, 255, { label: '标签描述' })
	const sort = sanitize_int(body.sort, { defaultVal: 0, label: '排序' })
	const isEnabled = body.is_enabled !== undefined ? Boolean(body.is_enabled) : true

	try {
		await db.query(
			`INSERT INTO fc_tag (id, name, slug, description, sort, is_enabled, insert_time)
			 VALUES ($1, $2, $3, $4, $5, $6, ${NOW_SQL})`,
			[newId, name, slug, description, sort, isEnabled],
		)
	} catch (error) {
		if (error?.code === '23505') throw new FcError(`标签 slug「${slug}」已存在`)
		throw error
	}
	return newId
}

export async function admin_update_tag_async(body = {}) {
	const id = sanitize_id(body.id, 'tagId')
	const { rows } = await db.query('SELECT * FROM fc_tag WHERE id = $1', [id])
	if (!rows.length) throw new FcError('标签不存在')
	const old = rows[0]

	const name = body.name !== undefined ? sanitize_text(body.name, 50, { required: true, label: '标签名称' }) : old.name
	const slug = body.slug !== undefined ? sanitize_slug(body.slug) : old.slug
	const description = body.description !== undefined ? sanitize_text(body.description, 255, { label: '标签描述' }) : old.description
	const sort = body.sort !== undefined ? sanitize_int(body.sort, { defaultVal: 0, label: '排序' }) : old.sort
	const isEnabled = body.is_enabled !== undefined ? Boolean(body.is_enabled) : old.is_enabled

	try {
		await db.query(
			`UPDATE fc_tag
			 SET name = $1, slug = $2, description = $3, sort = $4, is_enabled = $5, update_time = ${NOW_SQL}
			 WHERE id = $6`,
			[name, slug, description, sort, isEnabled, id],
		)
	} catch (error) {
		if (error?.code === '23505') throw new FcError(`标签 slug「${slug}」已存在`)
		throw error
	}
	return id
}

export async function admin_delete_tag_async(body = {}) {
	const id = sanitize_id(body.id, 'tagId')
	const force = Boolean(body.force)

	const { rows } = await db.query('SELECT COUNT(*)::int AS cnt FROM fc_game_tag WHERE tag_id = $1', [id])
	const count = rows[0]?.cnt || 0
	if (count > 0 && !force) {
		throw new FcError(`该标签仍关联 ${count} 款游戏，请先解除关联或确认强制删除`)
	}

	await with_tx_async(async client => {
		await client.query('DELETE FROM fc_game_tag WHERE tag_id = $1', [id])
		await client.query('DELETE FROM fc_tag WHERE id = $1', [id])
	})
	return id
}
