import { describe, expect, it } from 'vitest'
import { EvmToken, serializedEvmTokenSchema } from './token.js'

const checksummed = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
const normalized = '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'

const data = {
  chainId: 1,
  address: checksummed,
  symbol: 'USDC',
  name: 'USD Coin',
  decimals: 6,
  type: 'token',
} as const

describe('EvmToken address normalization', () => {
  it('normalizes in the constructor', () => {
    const token = new EvmToken(data)

    expect(token.address).toBe(normalized)
    expect(token.id).toBe(`1:${normalized}`)
    expect(token.toJSON().address).toBe(normalized)
  })

  it('normalizes when parsing the serialized schema', () => {
    expect(serializedEvmTokenSchema().parse(data).address).toBe(normalized)
  })

  it('rejects invalid addresses in the serialized schema', () => {
    expect(
      serializedEvmTokenSchema().safeParse({ ...data, address: '0x1' }).success,
    ).toBe(false)
  })
})
