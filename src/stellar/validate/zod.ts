import { createAddressSchema } from '../../generic/validate/create-address-schema.js'
import {
  isStellarAccountAddress,
  isStellarAddress,
  isStellarContractAddress,
  type StellarAccountAddress,
  type StellarAddress,
  type StellarContractAddress,
} from '../address.js'
import { normalizeStellarAddress } from '../utils/normalize-address.js'

export const stellarAddress = () =>
  createAddressSchema(
    isStellarAddress,
    normalizeStellarAddress<StellarAddress>,
    true,
  )

export const stellarAccountAddress = () =>
  createAddressSchema(
    isStellarAccountAddress,
    normalizeStellarAddress<StellarAccountAddress>,
    true,
  )

export const stellarContractAddress = () =>
  createAddressSchema(
    isStellarContractAddress,
    normalizeStellarAddress<StellarContractAddress>,
    true,
  )

export const szstellar = {
  accountAddress: stellarAccountAddress,
  address: stellarAddress,
  contractAddress: stellarContractAddress,
}
