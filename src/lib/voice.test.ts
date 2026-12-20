import { describe, expect, it } from 'vitest'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import { clipUrl } from './voice'

describe('clipUrl', () => {
  it('uses the Spanish clip only where the Spanish reply differs', () => {
    en.demo.forEach((line, i) => {
      const url = clipUrl('es', i)
      if (es.demo[i].umi === line.umi)
        expect(url).toBe(`${import.meta.env.BASE_URL}voice/en_${i}.mp3`)
      else expect(url).toBe(`${import.meta.env.BASE_URL}voice/es_${i}.mp3`)
      expect(clipUrl('en', i)).toBe(`${import.meta.env.BASE_URL}voice/en_${i}.mp3`)
    })
  })
})
