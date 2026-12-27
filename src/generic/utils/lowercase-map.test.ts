import { describe, expect, it } from 'vitest'
import { LowercaseMap } from './lowercase-map.js'

describe('LowercaseMap', () => {
  it('lowercases constructor entries', () => {
    const map = new LowercaseMap([['ABC', 1]])

    expect([...map.keys()]).toEqual(['abc'])
    expect(map.get('ABC')).toBe(1)
  })

  it('ignores key casing', () => {
    const map = new LowercaseMap<string, number>()
    map.set('ABC', 1).set('abc', 2)

    expect([...map]).toEqual([['abc', 2]])
    expect(map.has('Abc')).toBe(true)
    expect(map.delete('ABC')).toBe(true)
    expect(map.size).toBe(0)
  })
})
