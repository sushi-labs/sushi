import type { EvmChainId } from '../../chain/chains.js'
import type { EvmAddress } from '../../currency/token.js'
import type { EvmID } from '../id.js'
import type { SushiSwapProtocol } from './protocol.js'

export type PoolId = {
  id: EvmID
  address: EvmAddress<'n'>
  chainId: EvmChainId

  protocol: SushiSwapProtocol
}
