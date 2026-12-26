import { describe, expect, it } from 'vitest'
import { SvmChainId } from '../../../chain/index.js'
import { SvmToken, svmAddress } from '../../../currency/token.js'
import { SVM_USDC } from '../tokens/USDC.js'
import { isSvmStable } from './stables.js'

describe('isSvmStable', () => {
  const usdc = SVM_USDC[SvmChainId.SOLANA]

  it('identifies stable tokens', () => {
    expect(isSvmStable(usdc)).toBe(true)
  })

  it('treats addresses as case-sensitive', () => {
    const other = new SvmToken({
      chainId: SvmChainId.SOLANA,
      address: svmAddress(usdc.address.replace('EPjF', 'EPJF')),
      symbol: 'USDC',
      name: 'Not USDC',
      decimals: 6,
    })

    expect(isSvmStable(other)).toBe(false)
  })
})
