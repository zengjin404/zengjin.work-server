import base from '#api_util/base.js'
import db from '#api_util/db.js'

import {
	FcError,
	NOW_SQL,
	format_row,
	format_rows,
	parse_page,
	sanitize_aliases,
	sanitize_id,
	sanitize_int,
	sanitize_json_obj,
	sanitize_text,
	with_tx_async,
} from './common.js'

const VALID_GAME_STATUSES = new Set(['draft', 'published', 'offline'])
const SORT_SQL_MAP = {
	new: 'g.insert_time DESC, g.sort DESC, g.id DESC',
	hot: 'g.play_count DESC, g.sort DESC, g.insert_time DESC',
	az: 'g.name ASC, g.id ASC',
	featured: 'g.featured_weight DESC, g.sort DESC, g.insert_time DESC',
}

/**
 * 批量聚合游戏关联数据（平台、分类、标签、资产）
 */
async function attach_game_relations_async(games, { includeAllAssets = false, publicSafe = false } = {}) {
	if (!games.length) return []
	const gameIds = games.map(g => g.id)

	const catEnabledSql = publicSafe ? 'AND c.is_enabled = true' : ''
	const tagEnabledSql = publicSafe ? 'AND t.is_enabled = true' : ''

	const [catRes, tagRes, assetRes] = await Promise.all([
		db.query(
			`SELECT gc.game_id, c.id, c.name, c.slug
			 FROM fc_game_category gc
			 JOIN fc_category c ON gc.category_id = c.id
			 WHERE gc.game_id = ANY($1) ${catEnabledSql}
			 ORDER BY c.sort DESC, c.id ASC`,
			[gameIds],
		),
		db.query(
			`SELECT gt.game_id, t.id, t.name, t.slug
			 FROM fc_game_tag gt
			 JOIN fc_tag t ON gt.tag_id = t.id
			 WHERE gt.game_id = ANY($1) ${tagEnabledSql}
			 ORDER BY t.sort DESC, t.id ASC`,
			[gameIds],
		),
		db.query(
			`SELECT ga.id AS link_id, ga.game_id, ga.asset_id, ga.usage, ga.version_label, ga.is_default, ga.sort, ga.config,
			        a.asset_type, a.platform_code, a.url, a.storage_key, a.original_name, a.extension, a.file_size, a.sha256, a.status AS asset_status
			 FROM fc_game_asset ga
			 JOIN fc_asset a ON ga.asset_id = a.id
			 WHERE ga.game_id = ANY($1) AND a.status <> 'deleted'
			 ORDER BY ga.is_default DESC, ga.sort ASC, ga.insert_time ASC`,
			[gameIds],
		),
	])

	const catMap = {}
	for (const r of catRes.rows) {
		if (!catMap[r.game_id]) catMap[r.game_id] = []
		catMap[r.game_id].push({ id: r.id, name: r.name, slug: r.slug })
	}

	const tagMap = {}
	for (const r of tagRes.rows) {
		if (!tagMap[r.game_id]) tagMap[r.game_id] = []
		tagMap[r.game_id].push({ id: r.id, name: r.name, slug: r.slug })
	}

	const sanitize_public_asset = r => ({
		id: r.asset_id,
		asset_id: r.asset_id,
		usage: r.usage,
		version_label: r.version_label,
		is_default: r.is_default,
		sort: r.sort,
		url: r.url,
		extension: r.extension,
		file_size: r.file_size,
		sha256: r.sha256,
	})

	const assetMap = {}
	for (const r of format_rows(assetRes.rows)) {
		if (!assetMap[r.game_id]) assetMap[r.game_id] = { roms: [], covers: [], screenshots: [] }
		const item = publicSafe ? sanitize_public_asset(r) : r
		if (r.usage === 'rom') assetMap[r.game_id].roms.push(item)
		else if (r.usage === 'cover') assetMap[r.game_id].covers.push(item)
		else if (r.usage === 'screenshot') assetMap[r.game_id].screenshots.push(item)
	}

	return format_rows(games).map(g => {
		const assets = assetMap[g.id] || { roms: [], covers: [], screenshots: [] }
		const defaultCover = assets.covers.find(c => c.is_default) || assets.covers[0] || null
		const defaultRom = assets.roms.find(r => r.is_default) || assets.roms[0] || null
		const gameRow = { ...g }
		if (publicSafe) {
			delete gameRow.delete_time
		}
		const baseItem = {
			...gameRow,
			cover: defaultCover?.url || '',
			default_rom: defaultRom ? { id: defaultRom.asset_id, url: defaultRom.url, version_label: defaultRom.version_label, sha256: defaultRom.sha256 } : null,
			categories: catMap[g.id] || [],
			tags: tagMap[g.id] || [],
		}
		if (includeAllAssets) {
			baseItem.roms = assets.roms
			baseItem.covers = assets.covers
			baseItem.screenshots = assets.screenshots
		}
		return baseItem
	})
}

/**
 * 公开首页聚合（精选推荐、最近上架、热门游戏、分类、平台）
 */
export async function get_home_async() {
	const [featuredRes, latestRes, hotRes, catRes, platRes] = await Promise.all([
		db.query(
			`SELECT g.*, p.code AS platform_code, p.name AS platform_name
			 FROM fc_game g
			 JOIN fc_platform p ON g.platform_id = p.id
			 WHERE g.status = 'published' AND g.delete_time IS NULL AND g.featured_weight > 0
			 ORDER BY g.featured_weight DESC, g.sort DESC, g.insert_time DESC
			 LIMIT 8`,
		),
		db.query(
			`SELECT g.*, p.code AS platform_code, p.name AS platform_name
			 FROM fc_game g
			 JOIN fc_platform p ON g.platform_id = p.id
			 WHERE g.status = 'published' AND g.delete_time IS NULL
			 ORDER BY g.insert_time DESC, g.id DESC
			 LIMIT 12`,
		),
		db.query(
			`SELECT g.*, p.code AS platform_code, p.name AS platform_name
			 FROM fc_game g
			 JOIN fc_platform p ON g.platform_id = p.id
			 WHERE g.status = 'published' AND g.delete_time IS NULL
			 ORDER BY g.play_count DESC, g.sort DESC
			 LIMIT 12`,
		),
		db.query(
			`SELECT c.id, c.name, c.slug, c.description, c.sort,
			        COUNT(g.id)::int AS game_count
			 FROM fc_category c
			 LEFT JOIN fc_game_category gc ON gc.category_id = c.id
			 LEFT JOIN fc_game g ON gc.game_id = g.id AND g.status = 'published' AND g.delete_time IS NULL
			 WHERE c.is_enabled = true
			 GROUP BY c.id
			 ORDER BY c.sort DESC, c.id ASC`,
		),
		db.query(
			`SELECT p.id, p.code, p.name, p.core_name, p.core_version, p.default_keymap,
			        COUNT(g.id)::int AS game_count
			 FROM fc_platform p
			 LEFT JOIN fc_game g ON g.platform_id = p.id AND g.status = 'published' AND g.delete_time IS NULL
			 WHERE p.is_enabled = true
			 GROUP BY p.id
			 ORDER BY p.sort DESC, p.id ASC`,
		),
	])

	const [featured, latest, hot] = await Promise.all([
		attach_game_relations_async(featuredRes.rows, { publicSafe: true }),
		attach_game_relations_async(latestRes.rows, { publicSafe: true }),
		attach_game_relations_async(hotRes.rows, { publicSafe: true }),
	])

	return {
		featured,
		latest,
		hot,
		categories: format_rows(catRes.rows),
		platforms: format_rows(platRes.rows),
	}
}

/**
 * 公开游戏列表 / 搜索（严格仅返回 published 且未软删）
 */
export async function list_public_games_async(query = {}) {
	const { page, pageSize, offset } = parse_page(query)
	const sortKey = String(query.sort || 'new').trim()
	if (!SORT_SQL_MAP[sortKey]) {
		throw new FcError(`非法排序参数 sort: ${sortKey}`)
	}
	const orderBy = SORT_SQL_MAP[sortKey]

	const wheres = ["g.status = 'published'", 'g.delete_time IS NULL']
	const binds = []
	let idx = 1

	if (query.platformCode) {
		wheres.push(`p.code = $${idx}`)
		binds.push(String(query.platformCode).trim().toLowerCase())
		idx++
	}
	if (query.categoryId) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_category gc JOIN fc_category c ON gc.category_id = c.id WHERE gc.game_id = g.id AND gc.category_id = $${idx} AND c.is_enabled = true)`)
		binds.push(sanitize_id(query.categoryId, 'categoryId'))
		idx++
	} else if (query.categorySlug) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_category gc JOIN fc_category c ON gc.category_id = c.id WHERE gc.game_id = g.id AND c.slug = $${idx} AND c.is_enabled = true)`)
		binds.push(String(query.categorySlug).trim().toLowerCase())
		idx++
	}

	if (query.tagId) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_tag gt JOIN fc_tag t ON gt.tag_id = t.id WHERE gt.game_id = g.id AND gt.tag_id = $${idx} AND t.is_enabled = true)`)
		binds.push(sanitize_id(query.tagId, 'tagId'))
		idx++
	} else if (query.tagSlug) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_tag gt JOIN fc_tag t ON gt.tag_id = t.id WHERE gt.game_id = g.id AND t.slug = $${idx} AND t.is_enabled = true)`)
		binds.push(String(query.tagSlug).trim().toLowerCase())
		idx++
	}

	if (query.keyword) {
		const kw = `%${String(query.keyword).trim()}%`
		wheres.push(`(g.name ILIKE $${idx} OR g.maker ILIKE $${idx + 1} OR EXISTS (SELECT 1 FROM unnest(g.aliases) a WHERE a ILIKE $${idx + 2}))`)
		binds.push(kw, kw, kw)
		idx += 3
	}

	const whereStr = `WHERE ${wheres.join(' AND ')}`

	const [countRes, listRes] = await Promise.all([
		db.query(`SELECT COUNT(*)::int AS count FROM fc_game g JOIN fc_platform p ON g.platform_id = p.id ${whereStr}`, binds),
		db.query(
			`SELECT g.*, p.code AS platform_code, p.name AS platform_name
			 FROM fc_game g
			 JOIN fc_platform p ON g.platform_id = p.id
			 ${whereStr}
			 ORDER BY ${orderBy}
			 LIMIT $${idx} OFFSET $${idx + 1}`,
			[...binds, pageSize, offset],
		),
	])

	const total = Number(countRes.rows[0]?.count || 0)
	const data = await attach_game_relations_async(listRes.rows, { publicSafe: true })
	return { data, total }
}

/**
 * 公开游戏详情（草稿、下架、软删均拒绝返回）
 */
export async function get_public_game_detail_async(query = {}) {
	const id = sanitize_id(query.id, 'gameId')
	const { rows } = await db.query(
		`SELECT g.*, p.code AS platform_code, p.name AS platform_name, p.core_name, p.core_version, p.default_keymap
		 FROM fc_game g
		 JOIN fc_platform p ON g.platform_id = p.id
		 WHERE g.id = $1 AND g.status = 'published' AND g.delete_time IS NULL`,
		[id],
	)
	if (!rows.length) throw new FcError('游戏不存在或未发布')

	const [detail] = await attach_game_relations_async(rows, { includeAllAssets: true, publicSafe: true })
	return detail
}

// ============================== 管理端 ==============================

export async function admin_overview_async() {
	const [gameRes, catRes, tagRes, assetRes, v2Res] = await Promise.all([
		db.query(`
			SELECT
				COUNT(*) FILTER (WHERE delete_time IS NULL)::int AS total,
				COUNT(*) FILTER (WHERE status = 'published' AND delete_time IS NULL)::int AS published,
				COUNT(*) FILTER (WHERE status = 'draft' AND delete_time IS NULL)::int AS draft,
				COUNT(*) FILTER (WHERE status = 'offline' AND delete_time IS NULL)::int AS offline,
				COUNT(*) FILTER (WHERE delete_time IS NOT NULL)::int AS deleted,
				COALESCE(SUM(play_count), 0)::bigint AS total_plays
			FROM fc_game
		`),
		db.query('SELECT COUNT(*)::int AS cnt FROM fc_category'),
		db.query('SELECT COUNT(*)::int AS cnt FROM fc_tag'),
		db.query("SELECT COUNT(*)::int AS cnt FROM fc_asset WHERE status <> 'deleted'"),
		db
			.query(
				`SELECT
					(SELECT COUNT(*)::int FROM fc_play_session WHERE started_at >= (NOW() AT TIME ZONE 'Asia/Shanghai') - INTERVAL '7 days') AS sessions_7d,
					(SELECT COUNT(DISTINCT user_id)::int FROM fc_play_session WHERE user_id IS NOT NULL AND started_at >= (NOW() AT TIME ZONE 'Asia/Shanghai') - INTERVAL '7 days') AS active_users_7d,
					(SELECT COUNT(*)::int FROM fc_user_save) AS cloud_saves,
					(SELECT COALESCE(SUM(file_size + thumb_size), 0)::bigint FROM fc_user_save) AS cloud_save_bytes,
					(SELECT COUNT(*)::int FROM fc_user_favorite) AS cloud_favorites`,
			)
			.catch(() => null),
	])

	const v2 = v2Res?.rows?.[0] || null
	return {
		games: gameRes.rows[0],
		categories: catRes.rows[0]?.cnt || 0,
		tags: tagRes.rows[0]?.cnt || 0,
		assets: assetRes.rows[0]?.cnt || 0,
		analytics: v2
			? {
					sessions_7d: Number(v2.sessions_7d) || 0,
					active_users_7d: Number(v2.active_users_7d) || 0,
					cloud_saves: Number(v2.cloud_saves) || 0,
					cloud_save_bytes: Number(v2.cloud_save_bytes) || 0,
					cloud_favorites: Number(v2.cloud_favorites) || 0,
				}
			: null,
	}
}

export async function admin_list_games_async(query = {}) {
	const { page, pageSize, offset } = parse_page(query)
	const wheres = []
	const binds = []
	let idx = 1

	if (String(query.deleted) === '1') {
		wheres.push('g.delete_time IS NOT NULL')
	} else {
		wheres.push('g.delete_time IS NULL')
	}

	if (query.status) {
		const status = String(query.status).trim()
		if (!VALID_GAME_STATUSES.has(status)) throw new FcError(`非法状态: ${status}`)
		wheres.push(`g.status = $${idx}`)
		binds.push(status)
		idx++
	}
	if (query.platformId) {
		wheres.push(`g.platform_id = $${idx}`)
		binds.push(sanitize_id(query.platformId, 'platformId'))
		idx++
	}
	if (query.categoryId) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_category gc WHERE gc.game_id = g.id AND gc.category_id = $${idx})`)
		binds.push(sanitize_id(query.categoryId, 'categoryId'))
		idx++
	}
	if (query.tagId) {
		wheres.push(`EXISTS (SELECT 1 FROM fc_game_tag gt WHERE gt.game_id = g.id AND gt.tag_id = $${idx})`)
		binds.push(sanitize_id(query.tagId, 'tagId'))
		idx++
	}
	if (String(query.featuredOnly || '') === '1') {
		wheres.push('g.featured_weight > 0')
	}
	if (String(query.missingCover || '') === '1') {
		wheres.push(
			"NOT EXISTS (SELECT 1 FROM fc_game_asset ga JOIN fc_asset a ON ga.asset_id = a.id WHERE ga.game_id = g.id AND ga.usage = 'cover' AND a.status <> 'deleted')",
		)
	}
	if (String(query.missingRom || '') === '1') {
		wheres.push(
			"NOT EXISTS (SELECT 1 FROM fc_game_asset ga JOIN fc_asset a ON ga.asset_id = a.id WHERE ga.game_id = g.id AND ga.usage = 'rom' AND a.status = 'active')",
		)
	}
	if (query.keyword) {
		const kw = `%${String(query.keyword).trim()}%`
		wheres.push(`(g.name ILIKE $${idx} OR g.maker ILIKE $${idx + 1} OR EXISTS (SELECT 1 FROM unnest(g.aliases) a WHERE a ILIKE $${idx + 2}))`)
		binds.push(kw, kw, kw)
		idx += 3
	}

	const adminSortMap = {
		default: 'g.sort DESC, g.insert_time DESC',
		new: 'g.insert_time DESC, g.id DESC',
		updated: 'COALESCE(g.update_time, g.insert_time) DESC, g.id DESC',
		hot: 'g.play_count DESC, g.insert_time DESC',
		featured: 'g.featured_weight DESC, g.sort DESC, g.insert_time DESC',
	}
	const adminOrderBy = adminSortMap[String(query.sort || 'default').trim()] || adminSortMap.default

	const whereStr = wheres.length ? `WHERE ${wheres.join(' AND ')}` : ''
	const [countRes, listRes] = await Promise.all([
		db.query(`SELECT COUNT(*)::int AS count FROM fc_game g ${whereStr}`, binds),
		db.query(
			`SELECT g.*, p.code AS platform_code, p.name AS platform_name
			 FROM fc_game g
			 JOIN fc_platform p ON g.platform_id = p.id
			 ${whereStr}
			 ORDER BY ${adminOrderBy}
			 LIMIT $${idx} OFFSET $${idx + 1}`,
			[...binds, pageSize, offset],
		),
	])

	const data = await attach_game_relations_async(listRes.rows)
	return { data, total: Number(countRes.rows[0]?.count || 0) }
}

export async function admin_get_game_detail_async(query = {}) {
	const id = sanitize_id(query.id, 'gameId')
	const { rows } = await db.query(
		`SELECT g.*, p.code AS platform_code, p.name AS platform_name, p.core_name, p.core_version, p.default_keymap
		 FROM fc_game g
		 JOIN fc_platform p ON g.platform_id = p.id
		 WHERE g.id = $1`,
		[id],
	)
	if (!rows.length) throw new FcError('游戏不存在')
	const [detail] = await attach_game_relations_async(rows, { includeAllAssets: true, publicSafe: true })
	return detail
}

async function sync_game_relations_tx(client, gameId, { categoryIds, tagIds, assets } = {}) {
	if (Array.isArray(categoryIds)) {
		await client.query('DELETE FROM fc_game_category WHERE game_id = $1', [gameId])
		for (const cid of [...new Set(categoryIds.map(v => sanitize_id(v, 'categoryId')))]) {
			await client.query('INSERT INTO fc_game_category (game_id, category_id) VALUES ($1, $2)', [gameId, cid])
		}
	}

	if (Array.isArray(tagIds)) {
		await client.query('DELETE FROM fc_game_tag WHERE game_id = $1', [gameId])
		for (const tid of [...new Set(tagIds.map(v => sanitize_id(v, 'tagId')))]) {
			await client.query('INSERT INTO fc_game_tag (game_id, tag_id) VALUES ($1, $2)', [gameId, tid])
		}
	}

	if (Array.isArray(assets)) {
		const assetIds = [...new Set(assets.map(item => sanitize_id(item?.assetId || item?.asset_id, 'assetId')))]
		if (assetIds.length) {
			const { rows: validAssets } = await client.query("SELECT id FROM fc_asset WHERE id = ANY($1) AND status = 'active'", [assetIds])
			if (validAssets.length !== assetIds.length) {
				throw new FcError('存在已删除或待清理的无效资产，无法关联到游戏')
			}
		}

		await client.query('DELETE FROM fc_game_asset WHERE game_id = $1', [gameId])
		const defaultSet = new Set()

		for (let i = 0; i < assets.length; i++) {
			const item = assets[i] || {}
			const assetId = sanitize_id(item.assetId || item.asset_id, 'assetId')
			const usage = String(item.usage || '').trim().toLowerCase()
			if (!['rom', 'cover', 'screenshot'].includes(usage)) {
				throw new FcError(`无效资源用途: ${usage}`)
			}
			let isDefault = Boolean(item.isDefault ?? item.is_default)
			if (usage === 'screenshot') isDefault = false
			if (isDefault) {
				if (defaultSet.has(usage)) isDefault = false
				else defaultSet.add(usage)
			}

			const versionLabel = sanitize_text(item.versionLabel ?? item.version_label, 80, { label: '版本说明' })
			const sort = sanitize_int(item.sort, { defaultVal: i * 10, label: '资源排序' })
			const config = sanitize_json_obj(item.config, { allowNull: false, label: '资源扩展配置' })

			await client.query(
				`INSERT INTO fc_game_asset (id, game_id, asset_id, usage, version_label, is_default, sort, config, insert_time)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, ${NOW_SQL})`,
				[base.getId(), gameId, assetId, usage, versionLabel, isDefault, sort, JSON.stringify(config)],
			)
		}
	}
}

export async function admin_insert_game_async(body = {}) {
	const name = sanitize_text(body.name, 120, { required: true, label: '游戏名称' })
	const platformId = sanitize_id(body.platformId || body.platform_id || 'fcplat_nes_01', 'platformId')
	const aliases = sanitize_aliases(body.aliases)
	const maker = sanitize_text(body.maker, 100, { label: '开发商' })
	const playerCount = sanitize_text(body.playerCount ?? body.player_count, 32, { label: '玩家人数' })
	const releaseDate = sanitize_text(body.releaseDate ?? body.release_date, 20, { label: '发售日期' })
	const summary = sanitize_text(body.summary, 500, { label: '简介摘要' })
	const description = sanitize_text(body.description, 10000, { label: '详细介绍' })
	const keymapConfig = sanitize_json_obj(body.keymapConfig ?? body.keymap_config, { allowNull: true, label: '键位配置' })
	const keymapDesc = sanitize_json_obj(body.keymapDesc ?? body.keymap_desc, { allowNull: true, label: '操作说明' })
	const featuredWeight = sanitize_int(body.featuredWeight ?? body.featured_weight, { defaultVal: 0, label: '精选权重' })
	const sort = sanitize_int(body.sort, { defaultVal: 0, label: '排序' })
	const status = body.status ? String(body.status).trim() : 'draft'
	if (!VALID_GAME_STATUSES.has(status)) throw new FcError(`非法状态: ${status}`)

	const newId = base.getId()

	await with_tx_async(async client => {
		await client.query(
			`INSERT INTO fc_game
				(id, platform_id, name, aliases, maker, player_count, release_date, summary, description, keymap_config, keymap_desc, featured_weight, status, sort, insert_time)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb, $12, $13, $14, ${NOW_SQL})`,
			[
				newId,
				platformId,
				name,
				aliases,
				maker,
				playerCount,
				releaseDate,
				summary,
				description,
				keymapConfig ? JSON.stringify(keymapConfig) : null,
				keymapDesc ? JSON.stringify(keymapDesc) : null,
				featuredWeight,
				status === 'published' ? 'draft' : status, // 新增时先落草稿，需通过 publish 接口校验默认 ROM
				sort,
			],
		)
		await sync_game_relations_tx(client, newId, {
			categoryIds: body.categoryIds ?? body.category_ids,
			tagIds: body.tagIds ?? body.tag_ids,
			assets: body.assets,
		})
	})

	return newId
}

export async function admin_update_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')

	await with_tx_async(async client => {
		const { rows } = await client.query('SELECT * FROM fc_game WHERE id = $1', [id])
		if (!rows.length) throw new FcError('游戏不存在')
		const old = rows[0]

		const name = body.name !== undefined ? sanitize_text(body.name, 120, { required: true, label: '游戏名称' }) : old.name
		const platformId = body.platformId !== undefined || body.platform_id !== undefined ? sanitize_id(body.platformId || body.platform_id, 'platformId') : old.platform_id
		const aliases = body.aliases !== undefined ? sanitize_aliases(body.aliases) : old.aliases
		const maker = body.maker !== undefined ? sanitize_text(body.maker, 100, { label: '开发商' }) : old.maker
		const playerCount = body.playerCount !== undefined || body.player_count !== undefined ? sanitize_text(body.playerCount ?? body.player_count, 32, { label: '玩家人数' }) : old.player_count
		const releaseDate = body.releaseDate !== undefined || body.release_date !== undefined ? sanitize_text(body.releaseDate ?? body.release_date, 20, { label: '发售日期' }) : old.release_date
		const summary = body.summary !== undefined ? sanitize_text(body.summary, 500, { label: '简介摘要' }) : old.summary
		const description = body.description !== undefined ? sanitize_text(body.description, 10000, { label: '详细介绍' }) : old.description
		const keymapConfig =
			body.keymapConfig !== undefined || body.keymap_config !== undefined
				? sanitize_json_obj(body.keymapConfig ?? body.keymap_config, { allowNull: true, label: '键位配置' })
				: old.keymap_config
		const keymapDesc =
			body.keymapDesc !== undefined || body.keymap_desc !== undefined
				? sanitize_json_obj(body.keymapDesc ?? body.keymap_desc, { allowNull: true, label: '操作说明' })
				: old.keymap_desc
		const featuredWeight =
			body.featuredWeight !== undefined || body.featured_weight !== undefined
				? sanitize_int(body.featuredWeight ?? body.featured_weight, { defaultVal: 0, label: '精选权重' })
				: old.featured_weight
		const sort = body.sort !== undefined ? sanitize_int(body.sort, { defaultVal: 0, label: '排序' }) : old.sort

		await client.query(
			`UPDATE fc_game
			 SET platform_id = $1, name = $2, aliases = $3, maker = $4, player_count = $5, release_date = $6,
			     summary = $7, description = $8, keymap_config = $9::jsonb, keymap_desc = $10::jsonb,
			     featured_weight = $11, sort = $12, update_time = ${NOW_SQL}
			 WHERE id = $13`,
			[
				platformId,
				name,
				aliases,
				maker,
				playerCount,
				releaseDate,
				summary,
				description,
				keymapConfig ? JSON.stringify(keymapConfig) : null,
				keymapDesc ? JSON.stringify(keymapDesc) : null,
				featuredWeight,
				sort,
				id,
			],
		)

		await sync_game_relations_tx(client, id, {
			categoryIds: body.categoryIds ?? body.category_ids,
			tagIds: body.tagIds ?? body.tag_ids,
			assets: body.assets,
		})
	})

	return id
}

export async function admin_publish_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')
	const { rows } = await db.query(
		`SELECT g.id,
		        EXISTS (
		          SELECT 1 FROM fc_game_asset ga
		          JOIN fc_asset a ON ga.asset_id = a.id
		          WHERE ga.game_id = g.id AND ga.usage = 'rom' AND ga.is_default = true AND a.status = 'active'
		        ) AS has_default_rom
		 FROM fc_game g
		 WHERE g.id = $1 AND g.delete_time IS NULL`,
		[id],
	)
	if (!rows.length) throw new FcError('游戏不存在或已软删除')
	if (!rows[0].has_default_rom) {
		throw new FcError('发布前必须先配置并指定默认 ROM')
	}

	await db.query(`UPDATE fc_game SET status = 'published', update_time = ${NOW_SQL} WHERE id = $1`, [id])
	return id
}

export async function admin_offline_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')
	await db.query(`UPDATE fc_game SET status = 'offline', update_time = ${NOW_SQL} WHERE id = $1`, [id])
	return id
}

/**
 * 软删除游戏（仅设 delete_time，不删 fc_asset 与七牛文件）
 */
export async function admin_delete_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')
	await db.query(`UPDATE fc_game SET delete_time = ${NOW_SQL}, update_time = ${NOW_SQL} WHERE id = $1`, [id])
	return id
}

export async function admin_restore_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')
	await db.query(`UPDATE fc_game SET delete_time = NULL, update_time = ${NOW_SQL} WHERE id = $1`, [id])
	return id
}

/**
 * 彻底删除回收站中的游戏（仅允许 delete_time IS NOT NULL 的游戏；释放资产关联但不删 fc_asset 与七牛文件，交由资源巡检安全清理）
 */
export async function admin_hard_delete_game_async(body = {}) {
	const id = sanitize_id(body.id, 'gameId')
	await with_tx_async(async client => {
		const { rows } = await client.query('SELECT id, delete_time FROM fc_game WHERE id = $1', [id])
		if (!rows.length) throw new FcError('游戏不存在')
		if (!rows[0].delete_time) throw new FcError('仅回收站中的游戏允许彻底删除，请先移入回收站')

		await client.query('DELETE FROM fc_game_asset WHERE game_id = $1', [id])
		await client.query('DELETE FROM fc_game_category WHERE game_id = $1', [id])
		await client.query('DELETE FROM fc_game_tag WHERE game_id = $1', [id])
		await client.query('DELETE FROM fc_game WHERE id = $1', [id])
	})
	return id
}
