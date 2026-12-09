import crypto from 'crypto'

import db from '#api_util/db.js'

/**
 * 文本翻译后端适配器与公共工具
 * 统一封装语言映射、引擎可用性探测、限流、参数校验与各翻译服务适配器
 */

export const MAX_TEXT_LENGTH = 5000

export const VALID_STYLES = ['standard', 'natural', 'faithful']

// 标准语言字典 (与前端保持一致)
export const LANGUAGES = [
	{ code: 'auto', name: '自动检测', enName: 'Auto Detect' },
	{ code: 'zh-CN', name: '简体中文', enName: 'Simplified Chinese' },
	{ code: 'zh-TW', name: '繁体中文', enName: 'Traditional Chinese' },
	{ code: 'en', name: '英语', enName: 'English' },
	{ code: 'ja', name: '日语', enName: 'Japanese' },
	{ code: 'ko', name: '韩语', enName: 'Korean' },
	{ code: 'fr', name: '法语', enName: 'French' },
	{ code: 'de', name: '德语', enName: 'German' },
	{ code: 'es', name: '西班牙语', enName: 'Spanish' },
	{ code: 'ru', name: '俄语', enName: 'Russian' },
	{ code: 'pt', name: '葡萄牙语', enName: 'Portuguese' },
	{ code: 'it', name: '意大利语', enName: 'Italian' },
	{ code: 'ar', name: '阿拉伯语', enName: 'Arabic' },
	{ code: 'th', name: '泰语', enName: 'Thai' },
	{ code: 'vi', name: '越南语', enName: 'Vietnamese' },
]

const SOURCE_LANG_SET = new Set(LANGUAGES.map(l => l.code))
const TARGET_LANG_SET = new Set(LANGUAGES.filter(l => l.code !== 'auto').map(l => l.code))
const LANG_NAME_MAP = Object.fromEntries(LANGUAGES.map(l => [l.code, l.name]))

// 各服务语言代码映射表
const ENGINE_LANG_MAPS = {
	tx: {
		auto: 'auto',
		'zh-CN': 'zh',
		'zh-TW': 'zh-TW',
		en: 'en',
		ja: 'ja',
		ko: 'ko',
		fr: 'fr',
		de: 'de',
		es: 'es',
		ru: 'ru',
		pt: 'pt',
		it: 'it',
		ar: 'ar',
		th: 'th',
		vi: 'vi',
	},
	hs: {
		auto: undefined,
		'zh-CN': 'zh',
		'zh-TW': 'zh-Hant',
		en: 'en',
		ja: 'ja',
		ko: 'ko',
		fr: 'fr',
		de: 'de',
		es: 'es',
		ru: 'ru',
		pt: 'pt',
		it: 'it',
		ar: 'ar',
		th: 'th',
		vi: 'vi',
	},
	google: {
		auto: undefined,
		'zh-CN': 'zh-CN',
		'zh-TW': 'zh-TW',
		en: 'en',
		ja: 'ja',
		ko: 'ko',
		fr: 'fr',
		de: 'de',
		es: 'es',
		ru: 'ru',
		pt: 'pt',
		it: 'it',
		ar: 'ar',
		th: 'th',
		vi: 'vi',
	},
	deepl: {
		source: {
			auto: undefined,
			'zh-CN': 'ZH',
			'zh-TW': 'ZH',
			en: 'EN',
			ja: 'JA',
			ko: 'KO',
			fr: 'FR',
			de: 'DE',
			es: 'ES',
			ru: 'RU',
			pt: 'PT',
			it: 'IT',
			ar: 'AR',
		},
		target: {
			'zh-CN': 'ZH-HANS',
			'zh-TW': 'ZH-HANT',
			en: 'EN-US',
			ja: 'JA',
			ko: 'KO',
			fr: 'FR',
			de: 'DE',
			es: 'ES',
			ru: 'RU',
			pt: 'PT-PT',
			it: 'IT',
			ar: 'AR',
		},
	},
	microsoft: {
		auto: undefined,
		'zh-CN': 'zh-Hans',
		'zh-TW': 'zh-Hant',
		en: 'en',
		ja: 'ja',
		ko: 'ko',
		fr: 'fr',
		de: 'de',
		es: 'es',
		ru: 'ru',
		pt: 'pt',
		it: 'it',
		ar: 'ar',
		th: 'th',
		vi: 'vi',
	},
}

// 引擎基础元数据定义
export const ENGINE_DEFINITIONS = [
	{ id: 'tx', name: '腾讯翻译', supportsStyle: false, order: 1 },
	{ id: 'hs', name: '火山翻译', supportsStyle: false, order: 2 },
	{ id: 'ai', name: 'AI 翻译', supportsStyle: true, order: 3 },
	{ id: 'google', name: 'Google Translate', supportsStyle: false, order: 4 },
	{ id: 'deepl', name: 'DeepL', supportsStyle: false, order: 5 },
	{ id: 'microsoft', name: 'Microsoft Translator', supportsStyle: false, order: 6 },
]

const VALID_ENGINE_SET = new Set(ENGINE_DEFINITIONS.map(e => e.id))

/**
 * 构建标准化翻译错误
 */
export class TranslateError extends Error {
	constructor(code, message) {
		super(message)
		this.name = 'TranslateError'
		this.code = code
	}
}

/**
 * 内存滑动窗口限流器 (按客户端 IP, 默认 60 次/60秒)
 */
const rateLimitMap = new Map()
const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 60

export function check_rateLimit(clientIp, now = Date.now()) {
	const key = clientIp || 'anonymous'
	const timestamps = rateLimitMap.get(key) || []
	const valid = timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS)
	if (valid.length >= RATE_LIMIT_MAX_REQUESTS) {
		rateLimitMap.set(key, valid)
		return false
	}
	valid.push(now)
	rateLimitMap.set(key, valid)
	// 防止内存无限增长
	if (rateLimitMap.size > 2000) {
		const oldestKey = rateLimitMap.keys().next().value
		rateLimitMap.delete(oldestKey)
	}
	return true
}

export function reset_rateLimit() {
	rateLimitMap.clear()
}

/**
 * 校验翻译入参
 */
export function validate_translateParams(payload = {}) {
	const text = typeof payload.text === 'string' ? payload.text : ''
	const sourceLang = typeof payload.sourceLang === 'string' && payload.sourceLang.trim() ? payload.sourceLang.trim() : 'auto'
	const targetLang = typeof payload.targetLang === 'string' ? payload.targetLang.trim() : ''
	const style = typeof payload.style === 'string' && payload.style.trim() ? payload.style.trim() : 'standard'
	const service = typeof payload.service === 'string' ? payload.service.trim() : ''

	if (!text.trim()) {
		return { ok: false, code: 'INVALID_PARAMS', message: '请输入待翻译的文本' }
	}
	if (text.length > MAX_TEXT_LENGTH) {
		return { ok: false, code: 'TEXT_TOO_LONG', message: `单次翻译文本不能超过 ${MAX_TEXT_LENGTH} 字符` }
	}
	if (!VALID_ENGINE_SET.has(service)) {
		return { ok: false, code: 'INVALID_SERVICE', message: '不支持的翻译引擎' }
	}
	if (!SOURCE_LANG_SET.has(sourceLang)) {
		return { ok: false, code: 'INVALID_LANGUAGE', message: '不支持的源语言' }
	}
	if (!TARGET_LANG_SET.has(targetLang)) {
		return { ok: false, code: 'INVALID_LANGUAGE', message: '不支持的目标语言' }
	}
	if (!VALID_STYLES.includes(style)) {
		return { ok: false, code: 'INVALID_STYLE', message: '不支持的翻译风格' }
	}

	return {
		ok: true,
		data: { text, sourceLang, targetLang, style, service },
	}
}

/**
 * 查询可用的 AI 翻译模型配置 (优先环境变量直配, 其次读取数据库 base_ai + base_ai_provider)
 */
async function select_aiModelConfig_async() {
	if (process.env.TRANSLATE_AI_URL && process.env.TRANSLATE_AI_API_KEY && process.env.TRANSLATE_AI_MODEL) {
		return {
			name: process.env.TRANSLATE_AI_MODEL,
			model: process.env.TRANSLATE_AI_MODEL,
			url: process.env.TRANSLATE_AI_URL,
			key: process.env.TRANSLATE_AI_API_KEY,
			provider: 'openai',
		}
	}

	try {
		const res = await db.query(
			`SELECT m.id, m.name, m.model, m.speed, m."isReasoning",
				p.provider AS provider, p.url AS url, p.key AS key
			 FROM base_ai m
			 JOIN base_ai_provider p ON p.id = m."providerId"
			 WHERE m.status = 1 AND p.status = 1 AND p.key IS NOT NULL AND p.key <> '' AND p.url IS NOT NULL AND p.url <> ''
			 ORDER BY m."isReasoning" ASC, m.speed ASC, m.sort ASC
			 LIMIT 1`,
		)
		return res.rows?.[0] || null
	} catch {
		return null
	}
}

/**
 * 检测所有引擎的真实可用状态 (不向前端暴露任何密钥)
 */
export async function select_translateServices_async() {
	const aiModel = await select_aiModelConfig_async()

	const statusMap = {
		tx: {
			available: Boolean(process.env.TENCENTCLOUD_SECRET_ID && process.env.TENCENTCLOUD_SECRET_KEY && process.env.TENCENTCLOUD_PROJECT_ID),
			reason: '未配置腾讯云翻译密钥 (TENCENTCLOUD_SECRET_ID / TENCENTCLOUD_SECRET_KEY / TENCENTCLOUD_PROJECT_ID)',
		},
		hs: {
			available: Boolean(process.env.VOLCENGINE_ACCESS_KEY_ID && process.env.VOLCENGINE_SECRET_ACCESS_KEY),
			reason: '未配置火山引擎翻译密钥 (VOLCENGINE_ACCESS_KEY_ID / VOLCENGINE_SECRET_ACCESS_KEY)',
		},
		ai: {
			available: Boolean(aiModel),
			reason: '暂未配置可用的 AI 服务商密钥，请在后台 AI 服务商中配置或设置 TRANSLATE_AI_* 环境变量',
		},
		google: {
			available: Boolean(process.env.GOOGLE_TRANSLATE_API_KEY),
			reason: '未配置 Google Translate 密钥 (GOOGLE_TRANSLATE_API_KEY)',
		},
		deepl: {
			available: Boolean(process.env.DEEPL_API_KEY),
			reason: '未配置 DeepL 密钥 (DEEPL_API_KEY)',
		},
		microsoft: {
			available: Boolean(process.env.MICROSOFT_TRANSLATOR_KEY),
			reason: '未配置 Microsoft Translator 密钥 (MICROSOFT_TRANSLATOR_KEY)',
		},
	}

	return ENGINE_DEFINITIONS.map(def => {
		const status = statusMap[def.id] || { available: false, reason: '暂未配置' }
		return {
			id: def.id,
			name: def.name,
			available: status.available,
			reason: status.available ? '' : status.reason,
			supportsStyle: def.supportsStyle,
			order: def.order,
		}
	})
}

/**
 * 带超时的 fetch 封装
 */
async function fetch_withTimeout_async(url, options = {}, timeoutMs = 15000) {
	const controller = new AbortController()
	const reqTimeout = setTimeout(() => controller.abort(), timeoutMs)
	try {
		return await fetch(url, {
			...options,
			signal: controller.signal,
		})
	} catch (err) {
		if (err?.name === 'AbortError') {
			throw new TranslateError('TIMEOUT', '翻译请求超时，请稍后重试')
		}
		throw new TranslateError('UPSTREAM_ERROR', '网络连接翻译服务失败')
	} finally {
		clearTimeout(reqTimeout)
	}
}

/**
 * 火山引擎 V4 签名计算
 */
function sign_volcRequest(method, path, query, headers, body, service, region, ak, sk) {
	const isoStr = new Date().toISOString()
	const xDate = isoStr.replace(/[:-]/g, '').replace(/\.\d{3}/, '')
	const date = xDate.substring(0, 8)
	const bodyStr = typeof body === 'string' ? body : JSON.stringify(body || '')
	const hashedPayload = crypto.createHash('sha256').update(bodyStr).digest('hex')

	const newHeaders = {
		...headers,
		host: 'translate.volcengineapi.com',
		'x-date': xDate,
	}
	const signedHeadersKeys = ['host', 'x-date']
	const canonicalHeaders = signedHeadersKeys.map(k => `${k}:${String(newHeaders[k]).trim()}`).join('\n') + '\n'
	const signedHeaders = 'host;x-date'

	const canonicalQuery = Object.keys(query)
		.sort()
		.map(key => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
		.join('&')

	const canonicalRequest = [method.toUpperCase(), path, canonicalQuery, canonicalHeaders, signedHeaders, hashedPayload].join('\n')
	const hashedCanonicalRequest = crypto.createHash('sha256').update(canonicalRequest).digest('hex')
	const credentialScope = `${date}/${region}/${service}/request`
	const stringToSign = ['HMAC-SHA256', xDate, credentialScope, hashedCanonicalRequest].join('\n')

	const kDate = crypto.createHmac('sha256', sk).update(date).digest()
	const kRegion = crypto.createHmac('sha256', kDate).update(region).digest()
	const kService = crypto.createHmac('sha256', kRegion).update(service).digest()
	const kSigning = crypto.createHmac('sha256', kService).update('request').digest()
	const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex')

	return {
		'Content-Type': 'application/json',
		Host: 'translate.volcengineapi.com',
		'X-Date': xDate,
		Authorization: `HMAC-SHA256 Credential=${ak}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
	}
}

/**
 * 构建 AI 翻译提示词
 */
export function build_aiTranslationPrompt({ sourceLang, targetLang, style }) {
	const stylePrompts = {
		standard: '准确翻译原文，保持自然、通顺，不擅自增删信息。',
		natural: '在保证原意准确的前提下，采用目标语言母语者自然的日常表达方式。',
		faithful: '尽可能保留原文的语义、语气、句式结构和表达细节，不随意改写。',
	}
	const sourceDesc = sourceLang === 'auto' ? '自动识别的源语言' : LANG_NAME_MAP[sourceLang] || sourceLang
	const targetDesc = LANG_NAME_MAP[targetLang] || targetLang
	const styleDesc = stylePrompts[style] || stylePrompts.standard

	return [
		`你是一个专业的文本翻译引擎。`,
		`任务：将用户提供的文本从${sourceDesc}翻译为${targetDesc}。`,
		`风格要求：${styleDesc}`,
		`严格约束：`,
		`1. 只输出最终译文，不要输出任何解释、开场白、结束语或注释；`,
		`2. 严格保留原文的段落结构和换行格式；`,
		`3. 不要给译文整体包裹额外的引号或代码块标记。`,
	].join('\n')
}

// ------------------------------------ 引擎适配器实现 ------------------------------------

async function translate_byTx_async({ text, sourceLang, targetLang }) {
	if (!process.env.TENCENTCLOUD_SECRET_ID || !process.env.TENCENTCLOUD_SECRET_KEY || !process.env.TENCENTCLOUD_PROJECT_ID) {
		throw new TranslateError('SERVICE_UNAVAILABLE', '腾讯翻译服务暂未配置')
	}

	const source = ENGINE_LANG_MAPS.tx[sourceLang]
	const target = ENGINE_LANG_MAPS.tx[targetLang]
	if (!source || !target) {
		throw new TranslateError('UNSUPPORTED_LANGUAGE', '腾讯翻译暂不支持所选语言')
	}

	const tencentcloud = await import('tencentcloud-sdk-nodejs-tmt')
	const TmtClient = tencentcloud.tmt.v20180321.Client
	const client = new TmtClient({
		credential: {
			secretId: process.env.TENCENTCLOUD_SECRET_ID,
			secretKey: process.env.TENCENTCLOUD_SECRET_KEY,
		},
		region: 'ap-seoul',
		profile: {
			httpProfile: {
				endpoint: 'tmt.tencentcloudapi.com',
				reqTimeout: 15,
			},
		},
	})

	try {
		const res = await client.TextTranslate({
			SourceText: text,
			Source: source,
			Target: target,
			ProjectId: +process.env.TENCENTCLOUD_PROJECT_ID,
		})
		return {
			text: res?.TargetText ?? '',
			detectedSourceLang: res?.Source || null,
		}
	} catch {
		throw new TranslateError('UPSTREAM_ERROR', '腾讯翻译服务调用失败，请稍后重试')
	}
}

async function translate_byHs_async({ text, sourceLang, targetLang }) {
	const accessKeyId = process.env.VOLCENGINE_ACCESS_KEY_ID
	const secretAccessKey = process.env.VOLCENGINE_SECRET_ACCESS_KEY
	if (!accessKeyId || !secretAccessKey) {
		throw new TranslateError('SERVICE_UNAVAILABLE', '火山翻译服务暂未配置')
	}

	const targetLanguage = ENGINE_LANG_MAPS.hs[targetLang]
	const sourceLanguage = sourceLang === 'auto' ? undefined : ENGINE_LANG_MAPS.hs[sourceLang]
	if (!targetLanguage || (sourceLang !== 'auto' && !sourceLanguage)) {
		throw new TranslateError('UNSUPPORTED_LANGUAGE', '火山翻译暂不支持所选语言')
	}

	const requestBody = {
		TargetLanguage: targetLanguage,
		TextList: [text],
	}
	if (sourceLanguage) requestBody.SourceLanguage = sourceLanguage

	const queryParams = { Action: 'TranslateText', Version: '2020-06-01' }
	const signedHeaders = sign_volcRequest('POST', '/', queryParams, {}, requestBody, 'translate', 'cn-north-1', accessKeyId, secretAccessKey)
	const url = `https://translate.volcengineapi.com/?${new URLSearchParams(queryParams).toString()}`

	const response = await fetch_withTimeout_async(
		url,
		{
			method: 'POST',
			headers: signedHeaders,
			body: JSON.stringify(requestBody),
		},
		15000,
	)

	if (!response.ok) {
		throw new TranslateError('UPSTREAM_ERROR', '火山翻译服务响应异常')
	}

	const resJson = await response.json().catch(() => null)
	if (!resJson || resJson.ResponseMetadata?.Error) {
		throw new TranslateError('UPSTREAM_ERROR', '火山翻译服务返回错误')
	}

	const first = resJson.TranslationList?.[0]
	return {
		text: first?.Translation ?? '',
		detectedSourceLang: first?.DetectedSourceLanguage || null,
	}
}

async function translate_byAi_async({ text, sourceLang, targetLang, style }) {
	const modelConfig = await select_aiModelConfig_async()
	if (!modelConfig) {
		throw new TranslateError('SERVICE_UNAVAILABLE', 'AI 翻译服务暂未配置可用模型密钥')
	}

	const systemPrompt = build_aiTranslationPrompt({ sourceLang, targetLang, style })
	const response = await fetch_withTimeout_async(
		modelConfig.url,
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${modelConfig.key}`,
			},
			body: JSON.stringify({
				model: modelConfig.model,
				messages: [
					{ role: 'system', content: systemPrompt },
					{ role: 'user', content: text },
				],
				temperature: style === 'faithful' ? 0.1 : style === 'natural' ? 0.5 : 0.2,
				stream: false,
			}),
		},
		25000,
	)

	if (!response.ok) {
		if (response.status === 401 || response.status === 403) {
			throw new TranslateError('SERVICE_UNAVAILABLE', 'AI 翻译服务鉴权失败')
		}
		if (response.status === 429) {
			throw new TranslateError('RATE_LIMITED', 'AI 翻译服务请求过于频繁或额度不足')
		}
		throw new TranslateError('UPSTREAM_ERROR', 'AI 翻译服务响应异常')
	}

	const data = await response.json().catch(() => null)
	const content = data?.choices?.[0]?.message?.content
	if (typeof content !== 'string' || !content.trim()) {
		throw new TranslateError('UPSTREAM_ERROR', 'AI 翻译未返回有效译文')
	}

	return {
		text: content.replace(/^\n+|\n+$/g, ''),
		detectedSourceLang: null,
	}
}

async function translate_byGoogle_async({ text, sourceLang, targetLang }) {
	const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY
	if (!apiKey) {
		throw new TranslateError('SERVICE_UNAVAILABLE', 'Google Translate 暂未配置密钥')
	}

	const target = ENGINE_LANG_MAPS.google[targetLang]
	const source = sourceLang === 'auto' ? undefined : ENGINE_LANG_MAPS.google[sourceLang]
	if (!target || (sourceLang !== 'auto' && !source)) {
		throw new TranslateError('UNSUPPORTED_LANGUAGE', 'Google Translate 暂不支持所选语言')
	}

	const body = { q: text, target, format: 'text' }
	if (source) body.source = source

	const response = await fetch_withTimeout_async(
		`https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		},
		15000,
	)

	if (!response.ok) {
		throw new TranslateError('UPSTREAM_ERROR', 'Google Translate 服务响应异常')
	}

	const data = await response.json().catch(() => null)
	const first = data?.data?.translations?.[0]
	if (!first?.translatedText) {
		throw new TranslateError('UPSTREAM_ERROR', 'Google Translate 未返回有效译文')
	}

	return {
		text: first.translatedText,
		detectedSourceLang: first.detectedSourceLanguage || null,
	}
}

async function translate_byDeepL_async({ text, sourceLang, targetLang }) {
	const apiKey = process.env.DEEPL_API_KEY
	if (!apiKey) {
		throw new TranslateError('SERVICE_UNAVAILABLE', 'DeepL 暂未配置密钥')
	}

	const target = ENGINE_LANG_MAPS.deepl.target[targetLang]
	const source = sourceLang === 'auto' ? undefined : ENGINE_LANG_MAPS.deepl.source[sourceLang]
	if (!target || (sourceLang !== 'auto' && !source)) {
		throw new TranslateError('UNSUPPORTED_LANGUAGE', 'DeepL 暂不支持所选语言')
	}

	const endpoint = apiKey.endsWith(':fx') ? 'https://api-free.deepl.com/v2/translate' : 'https://api.deepl.com/v2/translate'
	const body = { text: [text], target_lang: target }
	if (source) body.source_lang = source

	const response = await fetch_withTimeout_async(
		endpoint,
		{
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `DeepL-Auth-Key ${apiKey}`,
			},
			body: JSON.stringify(body),
		},
		15000,
	)

	if (!response.ok) {
		throw new TranslateError('UPSTREAM_ERROR', 'DeepL 服务响应异常')
	}

	const data = await response.json().catch(() => null)
	const first = data?.translations?.[0]
	if (!first?.text) {
		throw new TranslateError('UPSTREAM_ERROR', 'DeepL 未返回有效译文')
	}

	return {
		text: first.text,
		detectedSourceLang: first.detected_source_language || null,
	}
}

async function translate_byMicrosoft_async({ text, sourceLang, targetLang }) {
	const apiKey = process.env.MICROSOFT_TRANSLATOR_KEY
	if (!apiKey) {
		throw new TranslateError('SERVICE_UNAVAILABLE', 'Microsoft Translator 暂未配置密钥')
	}

	const to = ENGINE_LANG_MAPS.microsoft[targetLang]
	const from = sourceLang === 'auto' ? undefined : ENGINE_LANG_MAPS.microsoft[sourceLang]
	if (!to || (sourceLang !== 'auto' && !from)) {
		throw new TranslateError('UNSUPPORTED_LANGUAGE', 'Microsoft Translator 暂不支持所选语言')
	}

	const params = new URLSearchParams({ 'api-version': '3.0', to })
	if (from) params.set('from', from)

	const headers = {
		'Content-Type': 'application/json',
		'Ocp-Apim-Subscription-Key': apiKey,
	}
	if (process.env.MICROSOFT_TRANSLATOR_REGION) {
		headers['Ocp-Apim-Subscription-Region'] = process.env.MICROSOFT_TRANSLATOR_REGION
	}

	const response = await fetch_withTimeout_async(
		`https://api.cognitive.microsofttranslator.com/translate?${params.toString()}`,
		{
			method: 'POST',
			headers,
			body: JSON.stringify([{ Text: text }]),
		},
		15000,
	)

	if (!response.ok) {
		throw new TranslateError('UPSTREAM_ERROR', 'Microsoft Translator 服务响应异常')
	}

	const data = await response.json().catch(() => null)
	const first = data?.[0]
	const translatedText = first?.translations?.[0]?.text
	if (typeof translatedText !== 'string') {
		throw new TranslateError('UPSTREAM_ERROR', 'Microsoft Translator 未返回有效译文')
	}

	return {
		text: translatedText,
		detectedSourceLang: first?.detectedLanguage?.language || null,
	}
}

const ADAPTERS = {
	tx: translate_byTx_async,
	hs: translate_byHs_async,
	ai: translate_byAi_async,
	google: translate_byGoogle_async,
	deepl: translate_byDeepL_async,
	microsoft: translate_byMicrosoft_async,
}

/**
 * 统一单引擎翻译调度入口
 */
export async function run_translation_async(params) {
	const adapter = ADAPTERS[params.service]
	if (!adapter) {
		throw new TranslateError('INVALID_SERVICE', '不支持的翻译引擎')
	}

	const start = performance.now()
	const result = await adapter(params)
	const duration = Math.round(performance.now() - start)

	return {
		service: params.service,
		text: result.text || '',
		duration,
		detectedSourceLang: result.detectedSourceLang || null,
	}
}
