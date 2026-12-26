import { describe, expectTypeOf, it } from 'vitest'
import { EvmChainId } from '../../evm/chain/chains.js'
import type { EvmAddress } from '../../evm/currency/token.js'
import type {
  StellarAccountAddress,
  StellarContractAddress,
} from '../../stellar/address.js'
import { StellarChainId } from '../../stellar/chain/chains.js'
import type { ChainId } from '../chain/chains.js'
import type { AddressFor, ContractAddressFor } from '../types/for-chain.js'
import { getNativeAddress } from './native-address.js'

describe('getNativeAddress', () => {
  it('is assignable to ContractAddressFor for a generic chain id', () => {
    function native<TChainId extends ChainId>(
      chainId: TChainId,
    ): ContractAddressFor<TChainId> {
      return getNativeAddress(chainId)
    }

    expectTypeOf(native).toBeFunction()
  })

  it('does not allow unknown casing as normalized for a generic chain id', () => {
    function invalid<TChainId extends ChainId>(
      address: AddressFor<TChainId>,
    ): AddressFor<TChainId, 'n'> {
      // @ts-expect-error unknown casing is not normalized
      return address
    }

    expectTypeOf(invalid).toBeFunction()
  })

  it('returns contract address types', () => {
    expectTypeOf(getNativeAddress(EvmChainId.ETHEREUM)).toEqualTypeOf<
      EvmAddress<'n'>
    >()

    expectTypeOf(getNativeAddress(StellarChainId.STELLAR)).toEqualTypeOf<
      StellarContractAddress<'n'>
    >()

    expectTypeOf(
      getNativeAddress(StellarChainId.STELLAR),
    ).not.toEqualTypeOf<StellarAccountAddress>()
  })
})
