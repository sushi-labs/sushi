import type { SushiSwapV3ChainId } from '../../config/features/sushiswap-v3.js'
import type { EvmAddress } from '../../currency/token.js'
import type { EvmID } from '../id.js'

export type SteerVaultId = {
  id: EvmID
  address: EvmAddress<'n'>
  chainId: SushiSwapV3ChainId
}
