import type { StellarAddress } from '../address.js'

export function normalizeStellarAddress<TAddress extends StellarAddress>(
  address: TAddress,
): Uppercase<TAddress> {
  return address.toUpperCase() as Uppercase<TAddress>
}
