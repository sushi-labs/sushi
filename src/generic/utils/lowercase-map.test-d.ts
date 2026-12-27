import { describe, expectTypeOf, it } from 'vitest'
import { LowercaseMap } from './lowercase-map.js'

describe('LowercaseMap types', () => {
  const map = new LowercaseMap<'ETH' | 'Usdc', number>([
    ['ETH', 1],
    ['usdc', 2],
  ])

  it('exposes lowercase keys', () => {
    expectTypeOf([...map.keys()]).toEqualTypeOf<('eth' | 'usdc')[]>()
    expectTypeOf([...map.entries()]).toEqualTypeOf<['eth' | 'usdc', number][]>()
    expectTypeOf([...map]).toEqualTypeOf<['eth' | 'usdc', number][]>()
    map.forEach((_value, key) => {
      expectTypeOf(key).toEqualTypeOf<'eth' | 'usdc'>()
    })
  })

  it('accepts original and lowercase keys', () => {
    expectTypeOf(map.get)
      .parameter(0)
      .toEqualTypeOf<'ETH' | 'Usdc' | 'eth' | 'usdc'>()
    expectTypeOf(map.get('ETH')).toEqualTypeOf<number | undefined>()

    // @ts-expect-error unknown key
    map.get('btc')
  })
})
