import type { EvmAddress } from '../currency/token.js'

export function normalizeEvmAddress(address: EvmAddress): EvmAddress<'n'> {
  return address.toLowerCase() as EvmAddress<'n'>
}
