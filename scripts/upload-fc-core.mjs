import crypto from 'node:crypto'
import qiniu from 'qiniu'

import provider from '../api_util/_storage_provider.js'
import JSZip from '../../zengjin.work-source/node_modules/jszip/dist/jszip.min.js'

const CORE_ZIP_URL = 'https://cdn.jsdelivr.net/gh/arianrhodsandlot/retroarch-emscripten-build@v1.22.2/retroarch/fceumm_libretro.zip'
const TARGET_PREFIX = 'apps/fc/cores/nes/'
const BUCKET_KEY = 'cdn'

const TARGET_FILES = [
	{ name: 'fceumm_libretro.js', mimeType: 'application/javascript; charset=utf-8' },
	{ name: 'fceumm_libretro.wasm', mimeType: 'application/wasm' },
]

async function fetch_zip_buffer() {
	const proxy = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || 'http://127.0.0.1:7897'
	try {
		const res = await fetch(CORE_ZIP_URL, { proxy })
		if (res.ok) return Buffer.from(await res.arrayBuffer())
	} catch {
		// 忽略代理失败，尝试直连
	}
	const direct = await fetch(CORE_ZIP_URL)
	if (!direct.ok) {
		throw new Error(`下载核心失败: HTTP ${direct.status}`)
	}
	return Buffer.from(await direct.arrayBuffer())
}

function upload_buffer(key, buffer, mimeType) {
	const bucketName = provider.getBucketName(BUCKET_KEY)
	const { token, domain } = provider.getUploadToken(BUCKET_KEY, {
		scope: `${bucketName}:${key}`,
	})

	const config = new qiniu.conf.Config()
	config.zone = qiniu.zone.Zone_z0
	const formUploader = new qiniu.form_up.FormUploader(config)
	const putExtra = new qiniu.form_up.PutExtra()
	putExtra.mimeType = mimeType

	return new Promise((resolve, reject) => {
		formUploader.put(token, key, buffer, putExtra, (err, respBody, respInfo) => {
			if (err) return reject(err)
			if (respInfo?.statusCode === 200) {
				const origin = String(domain || 'https://cdn.zengjin.work').replace(/\/$/, '')
				return resolve(`${origin}/${key}`)
			}
			reject(new Error(`上传失败(${respInfo?.statusCode}): ${JSON.stringify(respBody)}`))
		})
	})
}

async function main() {
	console.log(`开始下载核心包: ${CORE_ZIP_URL}`)
	const zipBuf = await fetch_zip_buffer()
	console.log(`下载完成，ZIP 大小: ${(zipBuf.length / 1024).toFixed(1)} KB`)

	const zip = await JSZip.loadAsync(zipBuf)
	for (const item of TARGET_FILES) {
		const entry = zip.file(item.name) || Object.values(zip.files).find(f => !f.dir && f.name.endsWith(`/${item.name}`))
		if (!entry) throw new Error(`ZIP 中未找到 ${item.name}`)

		const buf = Buffer.from(await entry.async('uint8array'))
		const sha256 = crypto.createHash('sha256').update(buf).digest('hex')
		const key = `${TARGET_PREFIX}${item.name}`
		const url = await upload_buffer(key, buf, item.mimeType)
		console.log(`上传成功: ${url} | size=${buf.length} bytes | sha256=${sha256}`)
	}
}

main().catch(err => {
	console.error(err)
	process.exit(1)
})
