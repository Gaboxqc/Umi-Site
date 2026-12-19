import { describe, expect, it } from 'vitest'
import { en } from './en'
import { es } from './es'

// Every path to a string in a dictionary, e.g. "hero.title" or "demo.2.rows.0.label".
function paths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'string' || typeof value === 'boolean') return [prefix]
  if (Array.isArray(value)) return value.flatMap((v, i) => paths(v, `${prefix}.${i}`))
  return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) =>
    paths(v, prefix ? `${prefix}.${k}` : k),
  )
}

describe('dictionaries', () => {
  it('es has exactly the keys of en, lists included', () => {
    expect(paths(es)).toEqual(paths(en))
  })

  it('has no empty strings', () => {
    for (const dict of [en, es]) {
      const empty = paths(dict).filter((path) => {
        const value = path
          .split('.')
          .reduce<unknown>((v, k) => (v as Record<string, unknown>)[k], dict)
        return value === ''
      })
      expect(empty).toEqual([])
    }
  })
})
