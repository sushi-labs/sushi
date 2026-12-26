import type { EvmChainId } from '../../chain/index.js'
import {
  type EvmAddress,
  EvmToken,
  type EvmTokenOrigin,
} from '../../currency/token.js'

export function addressMapToTokenMap<ChainId extends EvmChainId>(
  {
    decimals,
    symbol,
    name,
    origin,
  }: {
    decimals: number
    symbol: string
    name: string
    origin?: EvmTokenOrigin
  },
  map: Record<ChainId, EvmAddress<'n'>>,
) {
  return Object.fromEntries(
    Object.entries(map).map(([chainId, address]) => [
      Number(chainId) as ChainId,
      new EvmToken({
        chainId: Number(chainId) as EvmChainId,
        address: address as EvmAddress<'n'>,
        decimals,
        symbol,
        name,
        origin,
      }),
    ]),
  ) as Record<ChainId, EvmToken>
}
