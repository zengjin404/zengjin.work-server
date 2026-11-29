import { describe, expect, it, vi } from 'vitest'

import { generate_card_narrations_async, plan_narration_jobs } from '../cards_narration.js'
import { CardsPayloadError } from '../cards_schema.js'

function fake_mp3_buffer(seed = 0x55, length = 1200) {
	const buf = Buffer.alloc(length, seed)
	buf[0] = 0xff
	buf[1] = 0xf3
	return buf
}

describe('cards_narration — 三轨语音规划与宁缺毋滥策略', () => {
	it('中文名、英文名、简短介绍均非空时规划完整 3 轨并严格对齐生产语音参数', () => {
		const { jobs, skipped } = plan_narration_jobs({
			label: '小猫',
			en_label: 'cat',
			description: '毛茸茸的小动物，喜欢喵喵叫。',
		})

		expect(skipped).toHaveLength(0)
		expect(jobs).toHaveLength(3)

		expect(jobs[0]).toMatchObject({
			lang: 'zh',
			role: 'name',
			voice: 'zh-CN-XiaoxiaoNeural',
			rate: '+0%',
			pitch: '+0st',
			volume: '+0%',
			text: '小猫',
		})
		expect(jobs[1]).toMatchObject({
			lang: 'en',
			role: 'name',
			voice: 'en-US-JennyNeural',
			rate: '+0%',
			pitch: '+0st',
			volume: '+0%',
			text: 'cat',
		})
		expect(jobs[2]).toMatchObject({
			lang: 'zh',
			role: 'detail',
			voice: 'zh-CN-XiaoxiaoNeural',
			rate: '+0%',
			pitch: '+0st',
			volume: '+0%',
			text: '小猫。毛茸茸的小动物，喜欢喵喵叫。',
		})
	})

	it('简短介绍或英文名称为空时允许略过对应轨道（宁缺毋滥）', () => {
		const onlyName = plan_narration_jobs({ label: '苹果', en_label: '  ', description: '' })
		expect(onlyName.jobs.map(j => `${j.lang}/${j.role}`)).toEqual(['zh/name'])
		expect(onlyName.skipped.map(s => `${s.lang}/${s.role}`)).toEqual(['en/name', 'zh/detail'])

		const zhOnly = plan_narration_jobs({ label: '大象', en_label: '', description: '长鼻子的大力士。' })
		expect(zhOnly.jobs.map(j => `${j.lang}/${j.role}`)).toEqual(['zh/name', 'zh/detail'])
		expect(zhOnly.skipped.map(s => `${s.lang}/${s.role}`)).toEqual(['en/name'])
	})

	it('中文名称为空时抛出参数校验错误', () => {
		expect(() => plan_narration_jobs({ label: '  ', en_label: 'apple', description: '红红的苹果' })).toThrow(CardsPayloadError)
	})

	it('合成返回 base64 MP3 与完整 metadata，并在非法音频头时拒绝输出', async () => {
		const synthesizeBuffer = vi.fn(async job => fake_mp3_buffer(job.role === 'detail' ? 0x22 : 0x11, 1024))
		const result = await generate_card_narrations_async(
			{ label: '熊猫', en_label: 'panda', description: '黑白相间爱吃竹子。' },
			{ synthesizeBuffer },
		)

		expect(synthesizeBuffer).toHaveBeenCalledTimes(3)
		expect(result.tracks).toHaveLength(3)
		expect(result.tracks[0]).toMatchObject({
			lang: 'zh',
			role: 'name',
			mime_type: 'audio/mpeg',
			file_name: 'zh_name.mp3',
			byte_length: 1024,
			metadata: {
				lang: 'zh',
				role: 'name',
				voice: 'zh-CN-XiaoxiaoNeural',
				rate: '+0%',
				pitch: '+0st',
				volume: '+0%',
				text: '熊猫',
			},
		})
		expect(Buffer.from(result.tracks[0].base64, 'base64').subarray(0, 2)).toEqual(Buffer.from([0xff, 0xf3]))

		await expect(
			generate_card_narrations_async(
				{ label: '熊猫', en_label: '', description: '' },
				{ synthesizeBuffer: async () => Buffer.from('not-an-mp3') },
			),
		).rejects.toThrow(CardsPayloadError)
	})

	it('支持按 targets 仅生成指定单条语音，且目标无效时抛错', () => {
		const enOnly = plan_narration_jobs({
			label: '小狗',
			en_label: 'dog',
			description: '忠诚的好朋友。',
			targets: ['en/name'],
		})
		expect(enOnly.jobs.map(j => `${j.lang}/${j.role}`)).toEqual(['en/name'])
		expect(enOnly.skipped).toHaveLength(0)

		const emptyEn = plan_narration_jobs({
			label: '小狗',
			en_label: '',
			description: '忠诚的好朋友。',
			targets: ['en/name'],
		})
		expect(emptyEn.jobs).toHaveLength(0)
		expect(emptyEn.skipped.map(s => `${s.lang}/${s.role}`)).toEqual(['en/name'])

		expect(() => plan_narration_jobs({ label: '小狗', targets: ['invalid'] })).toThrow(CardsPayloadError)
	})
})
