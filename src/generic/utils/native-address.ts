import { isEvmChainId } from '../../evm/chain/chains.js'
import { evmNativeAddress } from '../../evm/config/simple-constants.js'
import { isMvmChainId } from '../../mvm/chain/chains.js'
import { mvmNativeAddress } from '../../mvm/config/simple-constants.js'
import { isStellarChainId } from '../../stellar/chain/chains.js'
import { stellarNativeAddress } from '../../stellar/config/simple-constants.js'
import { isSvmChainId } from '../../svm/chain/chains.js'
import { svmNativeAddress } from '../../svm/config/simple-constants.js'
import type { ChainId } from '../chain/chains.js'
import type { ContractAddressFor } from '../types/for-chain.js'
import { assertNever } from './assert-never.js'

export function getNativeAddress<TChainId extends ChainId>(
  chainId: TChainId,
): ContractAddressFor<TChainId, 'n'> {
  if (isEvmChainId(chainId)) {
    return evmNativeAddress as ContractAddressFor<TChainId, 'n'>
  }

  if (isMvmChainId(chainId)) {
    return mvmNativeAddress as ContractAddressFor<TChainId, 'n'>
  }

  if (isSvmChainId(chainId)) {
    return svmNativeAddress as ContractAddressFor<TChainId, 'n'>
  }

  if (isStellarChainId(chainId)) {
    return stellarNativeAddress as ContractAddressFor<TChainId, 'n'>
  }

  assertNever(chainId, `getNativeAddress, unsupported chainId: ${chainId}`)
}
