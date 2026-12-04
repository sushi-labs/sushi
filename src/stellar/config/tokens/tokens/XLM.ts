import { StellarChainId } from '../../../chain/chains.js'
import { StellarToken } from '../../../currency/token.js'
import { stellarNativeAddress } from '../../simple-constants.js'

export const STELLAR_XLM_ADDRESS = {
  [StellarChainId.STELLAR]: stellarNativeAddress,
} as const

export const STELLAR_XLM: Record<StellarChainId, StellarToken> = {
  [StellarChainId.STELLAR]: new StellarToken({
    chainId: StellarChainId.STELLAR,
    address: STELLAR_XLM_ADDRESS[StellarChainId.STELLAR],
    issuer: 'GDMTVHLWJTHSUDMZVVMXXH6VJHA2ZV3HNG5LYNAZ6RTWB7GISM6PGTUV',
    decimals: 7,
    symbol: 'XLM',
    name: 'XLM',
    origin: 'stellar.org',
    metadata: {
      icon: 'https://assets.coingecko.com/coins/images/100/large/Stellar_symbol_black_RGB.png',
    },
  }),
}
