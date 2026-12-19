import base from '#api_util/base.js'
import db from '#api_util/db.js'

import { FcError, NOW_SQL, format_rows, sanitize_id, sanitize_int, sanitize_slug, sanitize_text, with_tx_async } from './common.js'

export async function get_public_categories_async() {
	const { rows } = await db.query(
		`SELECT c.id, c.name, c.slug, c.description, c.sort,
		        COUNT(g.id)::int AS game_count
		 FROM fc_category c
		 LEFT JOIN fc_game_category gc ON gc.category_id = c.id
		 LEFT JOIN fc_game g ON gc.game_id = g.id AND g.status = 'published' AND g.delete_time IS NULL
		 WHERE c.is_enabled = true
		 GROUP BY c.id
		 ORDER BY c.sort DESC, c.id ASC`,
	)
	return format_rows(rows)
}

export async function admin_list_categories_async() {
	const { rows } = await db.query(
		`SELECT c.id, c.name, c.slug, c.description, c.sort, c.is_enabled, c.insert_time, c.update_time,
		        COUNT(g.id)::int AS game_count
		 FROM fc_category c
		 LEFT JOIN fc_game_category gc ON gc.category_id = c.id
		 LEFT JOIN fc_game g ON gc.game_id = g.id AND g.delete_time IS NULL
		 GROUP BY c.id
		 ORDER BY c.sort DESC, c.id ASC`,
	)
	return format_rows(rows)
}

export async function admin_insert_category_async(body = {}) {
	const name = sanitize_text(body.name, 50, { required: true, label: '分类名称' })
	const newId = base.getId()
	const slug = sanitize_slug(body.slug, `cat-${newId}`)
	const description = sanitize_text(body.description, 255, { label: '分类描述' })
	const sort = sanitize_int(body.sort, { defaultVal: 0, label: '排序' })
	const isEnabled = body.is_enabled !== undefined ? Boolean(body.is_enabled) : true

	try {
		await db.query(
			`INSERT INTO fc_category (id, name, slug, description, sort, is_enabled, insert_time)
			 VALUES ($1, $2, $3, $4, $5, $6, ${NOW_SQL})`,
			[newId, name, slug, description, sort, isEnabled],
		)
	} catch (error) {
		if (error?.code === '23505') throw new FcError(`分类 slug「${slug}」已存在`)
		throw error
	}
	return newId
}

export async function admin_update_category_async(body = {}) {
	const id = sanitize_id(body.id, 'categoryId')
	const { rows } = await db.query('SELECT * FROM fc_category WHERE id = $1', [id])
	if (!rows.length) throw new FcError('分类不存在')
	const old = rows[0]

	const name = body.name !== undefined ? sanitize_text(body.name, 50, { required: true, label: '分类名称' }) : old.name
	const slug = body.slug !== undefined ? sanitize_slug(body.slug) : old.slug
	const description = body.description !== undefined ? sanitize_text(body.description, 255, { label: '分类描述' }) : old.description
	const sort = body.sort !== undefined ? sanitize_int(body.sort, { defaultVal: 0, label: '排序' }) : old.sort
	const isEnabled = body.is_enabled !== undefined ? Boolean(body.is_enabled) : old.is_enabled

	try {
		await db.query(
			`UPDATE fc_category
			 SET name = $1, slug = $2, description = $3, sort = $4, is_enabled = $5, update_time = ${NOW_SQL}
			 WHERE id = $6`,
			[name, slug, description, sort, isEnabled, id],
		)
	} catch (error) {
		if (error?.code === '23505') throw new FcError(`分类 slug「${slug}」已存在`)
		throw error
	}
	return id
}

export async function admin_delete_category_async(body = {}) {
	const id = sanitize_id(body.id, 'categoryId')
	const force = Boolean(body.force)

	const { rows } = await db.query('SELECT COUNT(*)::int AS cnt FROM fc_game_category WHERE category_id = $1', [id])
	const count = rows[0]?.cnt || 0
	if (count > 0 && !force) {
		throw new FcError(`该分类仍关联 ${count} 款游戏，请先解除关联或确认强制删除`)
	}

	await with_tx_async(async client => {
		await client.query('DELETE FROM fc_game_category WHERE category_id = $1', [id])
		await client.query('DELETE FROM fc_category WHERE id = $1', [id])
	})
	return id
}
