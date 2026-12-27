import { describe, expect, it } from 'vitest'
import { EvmToken } from '../../../../evm/currency/token.js'
import { SushiSwapV3FeeAmount } from '../../../config/index.js'
import { computeSushiSwapV3PoolAddress } from './computePoolAddress.js'

describe('#computePoolAddress', () => {
  const factoryAddress = '0x1111111111111111111111111111111111111111'
  it('should correctly compute the pool address', () => {
    const tokenA = new EvmToken({
      chainId: 1,
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      decimals: 18,
      symbol: 'USDC',
      name: 'USD Coin',
    })
    const tokenB = new EvmToken({
      chainId: 1,
      address: '0x6b175474e89094c44da98b954eedeac495271d0f',
      decimals: 18,
      symbol: 'DAI',
      name: 'Dai Stablecoin',
    })
    const result = computeSushiSwapV3PoolAddress({
      factoryAddress,
      fee: SushiSwapV3FeeAmount.LOW,
      tokenA,
      tokenB,
    })

    expect(result).toEqual('0x90b1b09a9715cadbfd9331b3a7652b24bfbefd32')
  })

  it('should correctly compute the pool address', () => {
    const USDC = new EvmToken({
      chainId: 1,
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      decimals: 18,
      symbol: 'USDC',
      name: 'USD Coin',
    })
    const DAI = new EvmToken({
      chainId: 1,
      address: '0x6b175474e89094c44da98b954eedeac495271d0f',
      decimals: 18,
      symbol: 'DAI',
      name: 'Dai Stablecoin',
    })
    let tokenA = USDC
    let tokenB = DAI
    const resultA = computeSushiSwapV3PoolAddress({
      factoryAddress,
      fee: SushiSwapV3FeeAmount.LOW,
      tokenA,
      tokenB,
    })

    tokenA = DAI

    tokenB = USDC
    const resultB = computeSushiSwapV3PoolAddress({
      factoryAddress,
      fee: SushiSwapV3FeeAmount.LOW,
      tokenA,
      tokenB,
    })

    expect(resultA).toEqual(resultB)
  })

  describe('with address strings', () => {
    const usdc = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
    const dai = '0x6B175474E89094C44Da98b954EedeAC495271d0F'
    const params = {
      factoryAddress,
      fee: SushiSwapV3FeeAmount.LOW,
      chainId: 1,
    } as const

    it('returns the same address as with tokens, in any order', () => {
      const expected = '0x90b1b09a9715cadbfd9331b3a7652b24bfbefd32'

      expect(
        computeSushiSwapV3PoolAddress({ ...params, tokenA: usdc, tokenB: dai }),
      ).toBe(expected)
      expect(
        computeSushiSwapV3PoolAddress({ ...params, tokenA: dai, tokenB: usdc }),
      ).toBe(expected)
    })

    it('throws for the same token', () => {
      expect(() =>
        computeSushiSwapV3PoolAddress({
          ...params,
          tokenA: usdc,
          tokenB: usdc,
        }),
      ).toThrow()
    })
  })
})
