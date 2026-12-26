import type { EvmAddress } from '../../currency/token.js'
import type { PoolId } from '../sushi-pool/pool-id.js'

export type SushiPositionBase = {
  user: EvmAddress<'n'>
  unstakedBalance: bigint
  pool: PoolId
}
