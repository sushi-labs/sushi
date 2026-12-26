import { describe, expect, it } from 'vitest'
import { isEvmChainId } from '../../evm/chain/chains.js'
import { isEvmAddress } from '../../evm/currency/token.js'
import { normalizeEvmAddress } from '../../evm/utils/normalize-address.js'
import {
  createNormalizedTokenSchema,
  createSerializedTokenSchema,
} from './serialized-token.js'

const address = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
const data = {
  chainId: 1,
  address,
  symbol: 'USDC',
  name: 'USD Coin',
  decimals: 6,
  type: 'token',
}

describe('serialized token schemas', () => {
  it('keeps the address as is without a normalizer', () => {
    const schema = createSerializedTokenSchema({
      isChainId: isEvmChainId,
      isAddress: isEvmAddress,
    })

    expect(schema.parse(data).address).toBe(address)
  })

  it('normalizes the address with a normalizer', () => {
    const schema = createNormalizedTokenSchema({
      isChainId: isEvmChainId,
      isAddress: isEvmAddress,
      normalizeAddress: normalizeEvmAddress,
    })

    expect(schema.parse(data).address).toBe(address.toLowerCase())
  })
})
