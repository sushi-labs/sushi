import type { SwapApiSupportedChainId } from '../config/features/api.js'
import type { EvmAddress } from '../currency/token.js'

export async function getPrices(
  chainId: SwapApiSupportedChainId,
): Promise<Record<EvmAddress<'n'>, number>> {
  return fetch(`https://api.sushi.com/price/v1/${chainId}`).then((res) =>
    res.json(),
  )
}

export async function getPrice(
  chainId: SwapApiSupportedChainId,
  address: EvmAddress,
): Promise<number> {
  return fetch(`https://api.sushi.com/price/v1/${chainId}/${address}`).then(
    (res) => res.json(),
  )
}
