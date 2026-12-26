import { describe, expectTypeOf, it } from 'vitest'
import type * as z from 'zod'
import type { ID } from '../../generic/types/id.js'
import { getIdFromChainIdAddress } from '../../generic/utils/id.js'
import { normalizeAddress } from '../../generic/utils/normalize-address.js'
import type { EvmChainId } from '../chain/chains.js'
import type { EvmID } from '../types/id.js'
import { normalizeEvmAddress } from '../utils/normalize-address.js'
import type { evmAddress } from '../validate/zod.js'
import { type EvmAddress, EvmToken } from './token.js'

describe('EvmAddress normalization types', () => {
  it('only allows normalized -> unknown', () => {
    expectTypeOf<EvmAddress<'n'>>().toExtend<EvmAddress>()
    expectTypeOf<EvmAddress>().not.toExtend<EvmAddress<'n'>>()
    expectTypeOf<EvmAddress>().toEqualTypeOf<EvmAddress<'u'>>()
  })

  it('checks literals', () => {
    expectTypeOf<'0xabc'>().toExtend<EvmAddress<'n'>>()
    expectTypeOf<'0xAbC'>().not.toExtend<EvmAddress<'n'>>()
  })

  it('returns normalized addresses', () => {
    const address = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'

    expectTypeOf(normalizeEvmAddress(address)).toEqualTypeOf<EvmAddress<'n'>>()
    expectTypeOf(normalizeAddress(address as EvmAddress)).toEqualTypeOf<
      EvmAddress<'n'>
    >()
    expectTypeOf(
      normalizeAddress(address),
    ).toEqualTypeOf<'0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'>()
    expectTypeOf<z.infer<ReturnType<typeof evmAddress>>>().toEqualTypeOf<
      EvmAddress<'n'>
    >()
  })

  it('accepts any casing in the token, exposes normalized', () => {
    const data = {
      chainId: 1,
      address: '0x' as EvmAddress,
      symbol: 'T',
      name: 'T',
      decimals: 18,
      type: 'token',
    } as const

    expectTypeOf(EvmToken).toBeConstructibleWith(data)
    expectTypeOf<EvmToken['address']>().toEqualTypeOf<EvmAddress<'n'>>()
    expectTypeOf<EvmToken['id']>().toEqualTypeOf<EvmID>()
  })

  it('returns normalized ids', () => {
    const id = getIdFromChainIdAddress(1 as EvmChainId, '0x' as EvmAddress)

    expectTypeOf(id).toEqualTypeOf<ID<EvmChainId, EvmAddress<'n'>>>()
    expectTypeOf(id).toExtend<EvmID>()
  })
})
