import { CardsPayloadError, sanitize_text } from '#api_util/cards_schema.js'

/**
 * 图卡乐园（cards）服务端 TTS 语音合成工具
 *
 * 严格遵循 docs/cards.md §9.1 生产规范与「宁缺毋滥」原则：
 *   - 中文（中文名称 / 中文介绍）：zh-CN-XiaoxiaoNeural，rate=+0%，pitch=+0st，volume=+0%
 *   - 英文（英文名称）：en-US-JennyNeural，rate=+0%，pitch=+0st，volume=+0%
 *   - 格式：audio-24khz-48kbitrate-mono-mp3（24kHz / 48kbps / 单声道 MP3）
 *   - 字段为空的轨道一律略过，绝不用名称冒充介绍或空 text 强行合成。
 */

const OUTPUT_FORMAT_MP3 = 'audio-24khz-48kbitrate-mono-mp3'
const ZH_VOICE = 'zh-CN-XiaoxiaoNeural'
const EN_VOICE = 'en-US-JennyNeural'
const MIN_MP3_BYTES = 800

function is_valid_mp3_buffer(buffer) {
	if (!Buffer.isBuffer(buffer) || buffer.length < MIN_MP3_BYTES) return false
	// 标准 MP3 帧同步头（11 个连续 1）或 ID3 标签头
	const isMp3Sync = buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0
	const isId3 = buffer[0] === 0x49 && buffer[1] === 0x44 && buffer[2] === 0x33
	return isMp3Sync || isId3
}

const VALID_TARGETS = new Set(['zh/name', 'en/name', 'zh/detail'])

function normalize_targets(rawTargets) {
	if (rawTargets === undefined || rawTargets === null) return null
	const list = Array.isArray(rawTargets) ? rawTargets : String(rawTargets).split(',')
	const normalized = list
		.map(item => String(item || '').trim().toLowerCase())
		.filter(Boolean)
	if (normalized.length === 0) return null
	const valid = [...new Set(normalized.filter(item => VALID_TARGETS.has(item)))]
	if (valid.length === 0) throw new CardsPayloadError('无效的语音生成目标')
	return new Set(valid)
}

/** 根据表单文本规划待生成的语音轨道与跳过的轨道（支持可选 targets 定向筛选） */
export function plan_narration_jobs(input = {}) {
	const label = sanitize_text(input.label, 50, '中文名称')
	const enLabel = sanitize_text(input.en_label, 100, '英文名称')
	const description = sanitize_text(input.description, 255, '简短介绍')
	const targetSet = normalize_targets(input.targets)

	if (!label) throw new CardsPayloadError('请先填写中文名称')

	const jobs = []
	const skipped = []
	const wants = key => !targetSet || targetSet.has(key)

	// 1. 中文名称（label 必填）
	if (wants('zh/name')) {
		jobs.push({
			lang: 'zh',
			role: 'name',
			label: '中文名称',
			file_name: 'zh_name.mp3',
			voice: ZH_VOICE,
			rate: '+0%',
			pitch: '+0st',
			volume: '+0%',
			text: label,
		})
	}

	// 2. 英文名称（en_label 非空才生成）
	if (wants('en/name')) {
		if (enLabel) {
			jobs.push({
				lang: 'en',
				role: 'name',
				label: '英文名称',
				file_name: 'en_name.mp3',
				voice: EN_VOICE,
				rate: '+0%',
				pitch: '+0st',
				volume: '+0%',
				text: enLabel,
			})
		} else {
			skipped.push({ lang: 'en', role: 'name', label: '英文名称', reason: '英文名称为空' })
		}
	}

	// 3. 中文介绍（description 非空才生成，禁止用名称冒充介绍）
	if (wants('zh/detail')) {
		if (description) {
			jobs.push({
				lang: 'zh',
				role: 'detail',
				label: '中文介绍',
				file_name: 'zh_detail.mp3',
				voice: ZH_VOICE,
				rate: '+0%',
				pitch: '+0st',
				volume: '+0%',
				text: `${label}。${description}`,
			})
		} else {
			skipped.push({ lang: 'zh', role: 'detail', label: '中文介绍', reason: '简短介绍为空' })
		}
	}

	return { jobs, skipped }
}

async function default_synthesize_buffer_async(job) {
	const { MsEdgeTTS, OUTPUT_FORMAT } = await import('msedge-tts')
	const format = OUTPUT_FORMAT?.AUDIO_24KHZ_48KBITRATE_MONO_MP3 || OUTPUT_FORMAT_MP3
	const maxRetries = 3
	let lastError = null

	for (let attempt = 1; attempt <= maxRetries; attempt++) {
		const tts = new MsEdgeTTS({ enableLogger: false })
		try {
			await tts.setMetadata(job.voice, format)
			const { audioStream } = tts.toStream(job.text, {
				rate: job.rate,
				pitch: job.pitch,
				volume: job.volume,
			})
			const chunks = []
			audioStream.on('data', chunk => chunks.push(chunk))
			await new Promise((resolve, reject) => {
				audioStream.on('end', resolve)
				audioStream.on('error', reject)
			})
			const buffer = Buffer.concat(chunks)
			if (!is_valid_mp3_buffer(buffer)) {
				throw new Error(`生成的 MP3 音频校验失败（${job.label}，长度 ${buffer.length}）`)
			}
			return buffer
		} catch (error) {
			lastError = error
			if (attempt < maxRetries) {
				await new Promise(resolve => setTimeout(resolve, 600 * attempt))
			}
		} finally {
			try {
				tts.close()
			} catch {
				// ignore
			}
		}
	}

	throw lastError || new Error(`${job.label}语音合成失败`)
}

/** 合成卡片全部有效轨道语音，并返回 base64 与完整元数据 */
export async function generate_card_narrations_async(input = {}, { synthesizeBuffer = default_synthesize_buffer_async } = {}) {
	const { jobs, skipped } = plan_narration_jobs(input)
	const tracks = []

	for (const job of jobs) {
		const buffer = await synthesizeBuffer(job)
		if (!is_valid_mp3_buffer(buffer)) {
			throw new CardsPayloadError(`${job.label}语音格式校验失败`)
		}
		tracks.push({
			lang: job.lang,
			role: job.role,
			label: job.label,
			mime_type: 'audio/mpeg',
			file_name: job.file_name,
			byte_length: buffer.length,
			base64: buffer.toString('base64'),
			metadata: {
				lang: job.lang,
				role: job.role,
				voice: job.voice,
				rate: job.rate,
				pitch: job.pitch,
				volume: job.volume,
				text: job.text,
			},
		})
	}

	return { tracks, skipped }
}

/** 合成单句中文提问语音 MP3 Buffer（复用晓晓音色与 MP3 格式校验） */
export async function synthesize_zh_prompt_buffer_async(text = '') {
	const clean = String(text || '').trim()
	if (!clean) throw new CardsPayloadError('提问句式不能为空')
	const buffer = await default_synthesize_buffer_async({
		label: '提问语音',
		voice: ZH_VOICE,
		rate: '+0%',
		pitch: '+0st',
		volume: '+0%',
		text: clean,
	})
	if (!is_valid_mp3_buffer(buffer)) throw new CardsPayloadError('提问语音格式校验失败')
	return buffer
}
