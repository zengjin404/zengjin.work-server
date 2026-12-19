import db from '#api_util/db.js'

import { FcError, sanitize_id } from './common.js'

const PLAY_RATE_WINDOW_MS = 60 * 1000
const playRateMap = new Map()

function get_client_ip(req) {
	const forwarded = req?.headers?.['x-forwarded-for'] || req?.headers?.['x-real-ip'] || ''
	const first = String(forwarded).split(',')[0].trim()
	return first || req?.socket?.remoteAddress || 'unknown'
}

/**
 * 记录一次有效启动（仅当游戏已发布且未软删时计数；同 IP 同游戏 60s 内防刷）
 */
export async function record_valid_play_async({ body = {}, req = null } = {}) {
	const gameId = sanitize_id(body.gameId || body.id, 'gameId')

	const { rows } = await db.query(
		`SELECT id FROM fc_game WHERE id = $1 AND status = 'published' AND delete_time IS NULL`,
		[gameId],
	)
	if (!rows.length) {
		throw new FcError('游戏不存在或未发布')
	}

	const now = Date.now()
	if (playRateMap.size > 5000) {
		for (const [k, ts] of playRateMap.entries()) {
			if (now - ts > PLAY_RATE_WINDOW_MS) playRateMap.delete(k)
		}
	}

	const rateKey = `${get_client_ip(req)}:${gameId}`
	const lastTs = playRateMap.get(rateKey)
	if (lastTs && now - lastTs < PLAY_RATE_WINDOW_MS) {
		return { counted: false }
	}

	playRateMap.set(rateKey, now)
	await db.query('UPDATE fc_game SET play_count = play_count + 1 WHERE id = $1', [gameId])
	return { counted: true }
}
