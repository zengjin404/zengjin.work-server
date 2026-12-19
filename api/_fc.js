import { requireAdmin } from '#api_util/auth_middleware.js'
import base from '#api_util/base.js'
import {
	admin_asset_check_async,
	admin_asset_cleanup_async,
	admin_asset_inspect_async,
	admin_asset_mark_pending_async,
	admin_asset_register_async,
	admin_asset_token_async,
	admin_asset_unlink_async,
	admin_asset_unmark_pending_async,
} from '#api_util/fc/assets.js'
import { admin_delete_category_async, admin_insert_category_async, admin_list_categories_async, admin_update_category_async, get_public_categories_async } from '#api_util/fc/categories.js'
import { FcError } from '#api_util/fc/common.js'
import {
	admin_delete_game_async,
	admin_get_game_detail_async,
	admin_insert_game_async,
	admin_list_games_async,
	admin_offline_game_async,
	admin_overview_async,
	admin_publish_game_async,
	admin_restore_game_async,
	admin_update_game_async,
	get_home_async,
	get_public_game_detail_async,
	list_public_games_async,
} from '#api_util/fc/games.js'
import { admin_list_platforms_async, admin_update_platform_async, get_public_platforms_async } from '#api_util/fc/platforms.js'
import { record_valid_play_async } from '#api_util/fc/stats.js'
import { admin_delete_tag_async, admin_insert_tag_async, admin_list_tags_async, admin_update_tag_async, get_public_tags_async } from '#api_util/fc/tags.js'

const actions = { get: {}, post: {} }

// ============================== 公开接口（无需鉴权，仅返回 published 且未软删） ==============================

actions.get.home = async () => base.respSuccess({ data: await get_home_async() })
actions.get.list = async ({ query }) => base.respSuccess(await list_public_games_async(query))
actions.get.select = actions.get.list
actions.get.search = actions.get.list
actions.get.detail = async ({ query }) => base.respSuccess({ data: await get_public_game_detail_async(query) })
actions.get.categories = async () => base.respSuccess({ data: await get_public_categories_async() })
actions.get.category = actions.get.categories
actions.get.tags = async () => base.respSuccess({ data: await get_public_tags_async() })
actions.get.tag = actions.get.tags
actions.get.platforms = async () => base.respSuccess({ data: await get_public_platforms_async() })

actions.post.play = async ({ body, req }) => base.respSuccess({ data: await record_valid_play_async({ body, req }) })

// ============================== 管理接口（全部强制 requireAdmin） ==============================

actions.get.adminOverview = requireAdmin(async () => base.respSuccess({ data: await admin_overview_async() }))
actions.get.adminGames = requireAdmin(async ({ query }) => base.respSuccess(await admin_list_games_async(query)))
actions.get.adminGameDetail = requireAdmin(async ({ query }) => base.respSuccess({ data: await admin_get_game_detail_async(query) }))
actions.get.adminCategories = requireAdmin(async () => base.respSuccess({ data: await admin_list_categories_async() }))
actions.get.adminTags = requireAdmin(async () => base.respSuccess({ data: await admin_list_tags_async() }))
actions.get.adminPlatforms = requireAdmin(async () => base.respSuccess({ data: await admin_list_platforms_async() }))
actions.get.adminAssetInspect = requireAdmin(async ({ query }) => base.respSuccess({ data: await admin_asset_inspect_async(query) }))

actions.post.adminGameInsert = requireAdmin(async ({ body }) => base.respSuccess({ msg: '新增成功', data: await admin_insert_game_async(body) }))
actions.post.adminGameUpdate = requireAdmin(async ({ body }) => base.respSuccess({ msg: '更新成功', data: await admin_update_game_async(body) }))
actions.post.adminGamePublish = requireAdmin(async ({ body }) => base.respSuccess({ msg: '发布成功', data: await admin_publish_game_async(body) }))
actions.post.adminGameOffline = requireAdmin(async ({ body }) => base.respSuccess({ msg: '下架成功', data: await admin_offline_game_async(body) }))
actions.post.adminGameDelete = requireAdmin(async ({ body }) => base.respSuccess({ msg: '已移入回收站', data: await admin_delete_game_async(body) }))
actions.post.adminGameRestore = requireAdmin(async ({ body }) => base.respSuccess({ msg: '恢复成功', data: await admin_restore_game_async(body) }))

actions.post.adminCategoryInsert = requireAdmin(async ({ body }) => base.respSuccess({ msg: '新增成功', data: await admin_insert_category_async(body) }))
actions.post.adminCategoryUpdate = requireAdmin(async ({ body }) => base.respSuccess({ msg: '更新成功', data: await admin_update_category_async(body) }))
actions.post.adminCategoryDelete = requireAdmin(async ({ body }) => base.respSuccess({ msg: '删除成功', data: await admin_delete_category_async(body) }))

actions.post.adminTagInsert = requireAdmin(async ({ body }) => base.respSuccess({ msg: '新增成功', data: await admin_insert_tag_async(body) }))
actions.post.adminTagUpdate = requireAdmin(async ({ body }) => base.respSuccess({ msg: '更新成功', data: await admin_update_tag_async(body) }))
actions.post.adminTagDelete = requireAdmin(async ({ body }) => base.respSuccess({ msg: '删除成功', data: await admin_delete_tag_async(body) }))

actions.post.adminPlatformUpdate = requireAdmin(async ({ body }) => base.respSuccess({ msg: '更新成功', data: await admin_update_platform_async(body) }))

actions.post.adminAssetCheck = requireAdmin(async ({ body }) => base.respSuccess({ data: await admin_asset_check_async(body) }))
actions.post.adminAssetToken = requireAdmin(async ({ body }) => base.respSuccess({ data: await admin_asset_token_async(body) }))
actions.post.assetToken = actions.post.adminAssetToken
actions.post.adminAssetRegister = requireAdmin(async ({ body }) => base.respSuccess({ msg: '资产登记成功', data: await admin_asset_register_async(body) }))
actions.post.adminAssetUnlink = requireAdmin(async ({ body }) => base.respSuccess({ msg: '解除关联成功', data: await admin_asset_unlink_async(body) }))
actions.post.adminAssetMarkPending = requireAdmin(async ({ body }) => base.respSuccess({ msg: '已标记为待清理', data: await admin_asset_mark_pending_async(body) }))
actions.post.adminAssetUnmarkPending = requireAdmin(async ({ body }) => base.respSuccess({ msg: '已取消待清理', data: await admin_asset_unmark_pending_async(body) }))
actions.post.adminAssetCleanup = requireAdmin(async ({ body }) => base.respSuccess({ msg: '清理成功', data: await admin_asset_cleanup_async(body) }))

// ============================== 路由分发 ==============================

export default async (req, resp) => {
	base.req = req
	base.resp = resp
	const { method, action, query, body } = base.getReqInfo()

	try {
		const handler = actions[method]?.[action]
		if (handler) {
			return await handler({ req, resp, query, body })
		}
		return base.respFailure({ msg: `未知操作: ${action}` })
	} catch (error) {
		if (error instanceof FcError) {
			return base.respFailure({ msg: error.message })
		}
		return base.respFailure({ msg: `服务器内部错误: ${error.message}` })
	}
}
