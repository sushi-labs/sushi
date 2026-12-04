import { describe, expect, it } from 'vitest'
import { StellarChainId } from '../../stellar/chain/chains.js'
import { STELLAR_XLM } from '../../stellar/config/tokens/tokens/XLM.js'
import { getIdFromChainIdAddress } from './id.js'
import { getNativeAddress } from './native-address.js'

describe('Stellar native address', () => {
  it('uses the XLM SAC for both native and token addresses', () => {
    const chainId = StellarChainId.STELLAR
    const address = getNativeAddress(chainId)
    const xlm = STELLAR_XLM[chainId]

    expect(address).toBe(
      'CAS3J7GYLGXMF6TDJBBYYSE3HQ6BBSMLNUQ34T6TZMYMW2EVH34XOWMA',
    )
    expect(xlm.address).toBe(address)
    expect(xlm.isToken).toBe(true)
    expect(getIdFromChainIdAddress(chainId, address)).toBe(xlm.id)
    expect(
      getIdFromChainIdAddress(chainId, address, { translateNative: true }),
    ).toBe('-4:NATIVE')
  })
})
