import type { AddressCasing } from '../generic/types/address-casing.js'

/**
 * - `'n'`: normalized (uppercase)
 * - `'u'`: unknown casing (default)
 *
 * Use `normalizeStellarAddress` to get from `'u'` to `'n'`.
 */
export type StellarAccountAddress<T extends AddressCasing = 'u'> = T extends 'n'
  ? `G${Uppercase<string>}`
  : `G${string}`
export type StellarContractAddress<T extends AddressCasing = 'u'> =
  T extends 'n' ? `C${Uppercase<string>}` : `C${string}`
export type StellarAddress<T extends AddressCasing = 'u'> =
  | StellarAccountAddress<T>
  | StellarContractAddress<T>
export type StellarTxHash = string

const stellarAccountAddressRegex = /^G[A-Z2-7]{55}$/i
const stellarContractAddressRegex = /^C[A-Z2-7]{55}$/i
const stellarAddressRegex = /^[GC][A-Z2-7]{55}$/i

export function isStellarAccountAddress(
  address: string,
): address is StellarAccountAddress {
  return stellarAccountAddressRegex.test(address)
}

export function isStellarContractAddress(
  address: string,
): address is StellarContractAddress {
  return stellarContractAddressRegex.test(address)
}

export function isStellarAddress(address: string): address is StellarAddress {
  return stellarAddressRegex.test(address)
}
