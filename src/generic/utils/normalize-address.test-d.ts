import { describe, expectTypeOf, it } from 'vitest'
import { EvmChainId } from '../../evm/chain/chains.js'
import type { EvmAddress } from '../../evm/currency/token.js'
import type { MvmAddress } from '../../mvm/currency/token.js'
import type {
  StellarAccountAddress,
  StellarContractAddress,
} from '../../stellar/address.js'
import { StellarChainId } from '../../stellar/chain/chains.js'
import { SvmChainId } from '../../svm/chain/chains.js'
import { type SvmAddress, svmAddress } from '../../svm/currency/token.js'
import type { ChainId } from '../chain/chains.js'
import type { AddressFor } from '../types/for-chain.js'
import { getIdFromChainIdAddress } from './id.js'
import { normalizeAddress } from './normalize-address.js'

describe('normalizeAddress types', () => {
  it('stays assignable to AddressFor for a generic chain id', () => {
    function normalize<TChainId extends ChainId>(
      chainId: TChainId,
      address: AddressFor<TChainId>,
    ): AddressFor<TChainId> {
      return normalizeAddress(chainId, address)
    }

    function getId<TChainId extends ChainId>(
      chainId: TChainId,
      address: AddressFor<TChainId>,
    ) {
      return getIdFromChainIdAddress(
        chainId,
        normalizeAddress(chainId, address),
      )
    }

    expectTypeOf(normalize).toBeFunction()
    expectTypeOf(getId).toBeFunction()
  })

  it('does not treat SVM literals starting with C or G as Stellar', () => {
    const address = svmAddress('ComputeBudget111111111111111111111111111111')

    expectTypeOf(normalizeAddress(address)).toEqualTypeOf(address)
    expectTypeOf(
      normalizeAddress(SvmChainId.SOLANA, address),
    ).toEqualTypeOf<SvmAddress>()
  })

  it('does not promise EVM casing when the chain may be another family', () => {
    function normalizeUnion(
      chainId: typeof EvmChainId.ETHEREUM | typeof SvmChainId.SOLANA,
      address: EvmAddress,
    ) {
      expectTypeOf(normalizeAddress(chainId, address)).toEqualTypeOf<
        EvmAddress<'n'> | SvmAddress
      >()
    }

    expectTypeOf(normalizeUnion).returns.toEqualTypeOf<void>()
  })

  it('narrows EVM addresses to normalized', () => {
    const address = '0x0000000000000000000000000000000000000000' as EvmAddress

    expectTypeOf(normalizeAddress(EvmChainId.ETHEREUM, address)).toEqualTypeOf<
      EvmAddress<'n'>
    >()
  })

  it('preserves SVM address types', () => {
    const address = 'So11111111111111111111111111111111111111112' as SvmAddress

    expectTypeOf(
      normalizeAddress(SvmChainId.SOLANA, address),
    ).toEqualTypeOf<SvmAddress>()
  })

  it('narrows Stellar account and contract addresses to normalized', () => {
    const accountAddress =
      'GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7' as StellarAccountAddress
    const contractAddress =
      'CCRSMJDITH3VK5QOGYCVZDAKIY5GL3RCG4TCVLIAVB662IW2V5KJGZGF' as StellarContractAddress

    expectTypeOf(
      normalizeAddress(StellarChainId.STELLAR, accountAddress),
    ).toEqualTypeOf<StellarAccountAddress<'n'>>()
    expectTypeOf(
      normalizeAddress(StellarChainId.STELLAR, contractAddress),
    ).toEqualTypeOf<StellarContractAddress<'n'>>()
  })

  it('narrows same-chain address unions', () => {
    function normalizeStellarUnion(
      address: StellarAccountAddress | StellarContractAddress,
    ) {
      expectTypeOf(
        normalizeAddress(StellarChainId.STELLAR, address),
      ).toEqualTypeOf<
        StellarAccountAddress<'n'> | StellarContractAddress<'n'>
      >()
    }

    expectTypeOf(normalizeStellarUnion).returns.toEqualTypeOf<void>()
  })

  it('narrows only the EVM member of cross-chain address unions', () => {
    function normalizeEvmOrSvmUnion(
      chainId: typeof EvmChainId.ETHEREUM | typeof SvmChainId.SOLANA,
      address: EvmAddress | SvmAddress,
    ) {
      expectTypeOf(normalizeAddress(chainId, address)).toEqualTypeOf<
        EvmAddress<'n'> | SvmAddress
      >()
    }

    expectTypeOf(normalizeEvmOrSvmUnion).returns.toEqualTypeOf<void>()
  })

  it('infers the address type without chain ids', () => {
    const evmAddress =
      '0x0000000000000000000000000000000000000000' as EvmAddress
    const mvmAddress = '0x1::coin::T' as MvmAddress
    const svmAddress =
      'So11111111111111111111111111111111111111112' as SvmAddress
    const stellarAccountAddress =
      'GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7' as StellarAccountAddress
    const stellarContractAddress =
      'CCRSMJDITH3VK5QOGYCVZDAKIY5GL3RCG4TCVLIAVB662IW2V5KJGZGF' as StellarContractAddress

    expectTypeOf(normalizeAddress(evmAddress)).toEqualTypeOf<EvmAddress<'n'>>()
    expectTypeOf(normalizeAddress(mvmAddress)).toEqualTypeOf<MvmAddress>()
    expectTypeOf(normalizeAddress(svmAddress)).toEqualTypeOf<SvmAddress>()
    expectTypeOf(normalizeAddress(stellarAccountAddress)).toEqualTypeOf<
      StellarAccountAddress<'n'>
    >()
    expectTypeOf(normalizeAddress(stellarContractAddress)).toEqualTypeOf<
      StellarContractAddress<'n'>
    >()
  })

  it('distributes over address unions without chain ids', () => {
    function normalizeStellarUnion(
      address: StellarAccountAddress | StellarContractAddress,
    ) {
      expectTypeOf(normalizeAddress(address)).toEqualTypeOf<
        StellarAccountAddress<'n'> | StellarContractAddress<'n'>
      >()
    }

    function normalizeEvmOrSvmUnion(address: EvmAddress | SvmAddress) {
      expectTypeOf(normalizeAddress(address)).toEqualTypeOf<
        EvmAddress<'n'> | SvmAddress
      >()
    }

    expectTypeOf(normalizeStellarUnion).returns.toEqualTypeOf<void>()
    expectTypeOf(normalizeEvmOrSvmUnion).returns.toEqualTypeOf<void>()
  })
})
