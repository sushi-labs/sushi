import { describe, expectTypeOf, it } from 'vitest'
import type * as z from 'zod'
import type {
  StellarAccountAddress,
  StellarContractAddress,
} from './address.js'
import type { StellarToken } from './currency/token.js'
import type { StellarID } from './types/id.js'
import type { stellarContractAddress } from './validate/zod.js'

describe('Stellar address normalization types', () => {
  it('only allows normalized -> unknown', () => {
    expectTypeOf<
      StellarContractAddress<'n'>
    >().toExtend<StellarContractAddress>()
    expectTypeOf<StellarContractAddress>().not.toExtend<
      StellarContractAddress<'n'>
    >()
    expectTypeOf<
      StellarAccountAddress<'n'>
    >().not.toExtend<StellarContractAddress>()
  })

  it('checks literals', () => {
    expectTypeOf<'CA2B'>().toExtend<StellarContractAddress<'n'>>()
    expectTypeOf<'Ca2b'>().not.toExtend<StellarContractAddress<'n'>>()
  })

  it('exposes normalized addresses', () => {
    expectTypeOf<StellarToken['address']>().toEqualTypeOf<
      StellarContractAddress<'n'>
    >()
    expectTypeOf<StellarToken['issuer']>().toEqualTypeOf<
      StellarAccountAddress<'n'> | undefined
    >()
    expectTypeOf<StellarToken['id']>().toExtend<StellarID>()
    expectTypeOf<
      z.infer<ReturnType<typeof stellarContractAddress>>
    >().toEqualTypeOf<StellarContractAddress<'n'>>()
  })
})
