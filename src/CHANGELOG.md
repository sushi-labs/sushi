# sushi

## 8.0.2

### Patch Changes

- [#574](https://github.com/sushi-labs/sushi/pull/574) [`ed261d9`](https://github.com/sushi-labs/sushi/commit/ed261d9fd4b1028ea3c673d9c5eb948bd6995d44) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Type the keys `LowercaseMap` exposes through `keys()`, `entries()`, `forEach` and iteration as `Lowercase<K>`, matching what it stores. Lookups and inserts still accept any casing of `K` that they did before, plus the lowercase form.

## 8.0.1

### Patch Changes

- [#572](https://github.com/sushi-labs/sushi/pull/572) [`103b7b7`](https://github.com/sushi-labs/sushi/commit/103b7b75670f2b8bc72713c291249a2c41f81938) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Sort the tokens in `computeSushiSwapV3PoolAddress` when they are passed as address strings. Passing them in the wrong order returned a wrong pool address. Passing the same address twice now throws, as it already did for `EvmToken`s.

  Compare addresses case-sensitively in `isSvmStable`, as Solana addresses are case-sensitive.

## 8.0.0

### Major Changes

- [#570](https://github.com/sushi-labs/sushi/pull/570) [`a392fe6`](https://github.com/sushi-labs/sushi/commit/a392fe62ede9b3b0a6f96d9a0eeed5c2f8d5fccb) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add a casing parameter to `EvmAddress` and the Stellar address types. `EvmAddress<'n'>` is normalized (lowercase), `StellarAddress<'n'>`, `StellarAccountAddress<'n'>` and `StellarContractAddress<'n'>` are normalized (uppercase). The default is `'u'`, unknown casing, so the bare types keep their meaning. `AddressFor` and `ContractAddressFor` accept the same parameter.

  Breaking type changes:

  - Addresses exposed by the SDK are now `'n'`: `EvmToken`, `StellarToken`, `EvmID`, `StellarID`, `normalizeAddress` and the chain-specific normalizers, `getNativeAddress`, `getIdFromChainIdAddress`, the zod schemas, pool address helpers and address constants. Code that assigns a plain `Address` to one of these types has to normalize it first.
  - `PoolId`, `SteerVaultId`, `Incentive` and `SushiPositionBase` require normalized addresses. Use `normalizeEvmAddress` when building them.
  - `getPrices` returns `Record<EvmAddress<'n'>, number>`. Use `prices[normalizeEvmAddress(address)]`.
  - `fromJSON`, the currency deserializers and `SushiSwapV2Pool.deserialize` take normalized serialized tokens. Parse external data with the matching schema first. Token constructors still accept any casing.
  - Init code hashes are typed as `Hex`.

  Runtime changes:

  - `serializedEvmTokenSchema` lowercases the address when parsing, `serializedStellarTokenSchema` uppercases the address and issuer.
  - The few EVM address constants that were checksummed are now lowercase.
  - `isStable`, `isLsd`, `unwrapEvmToken` and `EvmToken.sortsBefore` compare addresses exactly. This only affects token-like objects that weren't created by the `EvmToken` constructor.

  Comparing `'n'` and `'u'` addresses with `===` still compiles, use `isEvmAddressEqual` or `isStellarAddressEqual`.

## 7.7.1

### Patch Changes

- [#567](https://github.com/sushi-labs/sushi/pull/567) [`8b36a52`](https://github.com/sushi-labs/sushi/commit/8b36a52ead45dacdcad7901e04114b81473f9310) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Return the XLM Stellar Asset Contract from `getNativeAddress` for Stellar instead of the placeholder. XLM remains a `StellarToken` with its existing address-based ID. Callers that opt in to `translateNative` now get `-4:NATIVE` for the SAC.

## 7.7.0

### Minor Changes

- [#565](https://github.com/sushi-labs/sushi/pull/565) [`32a1a6e`](https://github.com/sushi-labs/sushi/commit/32a1a6e97fd9f13181dbb8a7b931891231e217ac) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove support for Harmony, zkLink Nova (chain ID 810180), and Blast, including chain definitions, feature configuration, token maps, contract addresses, and subgraph URLs. Remove the Blast-only USDB and USDPLUS token exports. Consumers must remove references to these chains and exports.

## 7.6.1

### Patch Changes

- [#562](https://github.com/sushi-labs/sushi/pull/562) [`7c372d7`](https://github.com/sushi-labs/sushi/commit/7c372d741533beeb6ec4408ae8e70e4493ba7f1b) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Adds SushiToken to Stellar tokens and default bases

## 7.6.0

### Minor Changes

- [#559](https://github.com/sushi-labs/sushi/pull/559) [`ad1e30f`](https://github.com/sushi-labs/sushi/commit/ad1e30f61bd1cd1df2e9df4bbe22c4858e0f5128) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add `SUSHISWAP_V4` to `SushiSwapProtocol` and export the `SushiSwapV4Protocol` type.

## 7.5.4

### Patch Changes

- [#556](https://github.com/sushi-labs/sushi/pull/556) [`e19518d`](https://github.com/sushi-labs/sushi/commit/e19518d9cfa9f134c22c594d9d357ba356bc800e) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Support target=RP and target=routeCode in getSwap with target-specific response validation and types.

## 7.5.3

### Patch Changes

- [#554](https://github.com/sushi-labs/sushi/pull/554) [`501068a`](https://github.com/sushi-labs/sushi/commit/501068aa5f29432b1e6070877a2144952b6dd597) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add the optional takeSurplus parameter to getSwap, with validation for integer values from 0 to 1000.

## 7.5.2

### Patch Changes

- [#552](https://github.com/sushi-labs/sushi/pull/552) [`bbf4b3b`](https://github.com/sushi-labs/sushi/commit/bbf4b3b92647c61a1eb473e2cec6840877f18095) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Update HyperEVM multisig address to new one

## 7.5.1

### Patch Changes

- [#551](https://github.com/sushi-labs/sushi/pull/551) [`3a603a4`](https://github.com/sushi-labs/sushi/commit/3a603a4055a8f814bc2fc344315105f7e52df7a8) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Switch the Robinhood Chain block explorer from Robinscan to Etherscan.

## 7.5.0

### Minor Changes

- [#547](https://github.com/sushi-labs/sushi/pull/547) [`b782b5d`](https://github.com/sushi-labs/sushi/commit/b782b5dc001c307231d59ca7bc7297c96b340111) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove Arbitrum Nova chain support and its token, subgraph, and feature configuration.

  Update viem to 2.57.2 to include Arc's multicall3 configuration.

## 7.4.0

### Minor Changes

- [#544](https://github.com/sushi-labs/sushi/pull/544) [`a04f5a1`](https://github.com/sushi-labs/sushi/commit/a04f5a14cbb25572de14b14a59f4dee1ba43cb5d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove ThunderCore chain support and its token, subgraph, and feature configuration.

### Patch Changes

- [#546](https://github.com/sushi-labs/sushi/pull/546) [`437f84c`](https://github.com/sushi-labs/sushi/commit/437f84c336be71e0bb0ec58bd53a5ed941d3536e) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - New position manager for Arc

## 7.3.15

### Patch Changes

- [#542](https://github.com/sushi-labs/sushi/pull/542) [`86d5f06`](https://github.com/sushi-labs/sushi/commit/86d5f0648d3ab268973ec892ad6335a68b32eaa0) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Adds WETH to Arc default bases

## 7.3.14

### Patch Changes

- [#540](https://github.com/sushi-labs/sushi/pull/540) [`cd8a567`](https://github.com/sushi-labs/sushi/commit/cd8a567602fcf528e3917ebc401b183e79a88dcc) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Adds WETH to Arc and makes it the default quote

## 7.3.13

### Patch Changes

- [#538](https://github.com/sushi-labs/sushi/pull/538) [`ea4d67f`](https://github.com/sushi-labs/sushi/commit/ea4d67ff04908ccd8c8c90a8aac06b81edcca6cf) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Fixes Robinhood's and Arc's V3 subgraph url to use the reduced version

## 7.3.12

### Patch Changes

- [#536](https://github.com/sushi-labs/sushi/pull/536) [`1a8a644`](https://github.com/sushi-labs/sushi/commit/1a8a644b115f8f755e09aac770ac216d62bd1453) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Updates viem and arc chain definition

## 7.3.11

### Patch Changes

- [#534](https://github.com/sushi-labs/sushi/pull/534) [`e9d9a1f`](https://github.com/sushi-labs/sushi/commit/e9d9a1fc66acaad7d0a5e193bee8156c355f9121) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Adds config for V2/V3 Uniswap on Arc

## 7.3.10

### Patch Changes

- [#532](https://github.com/sushi-labs/sushi/pull/532) [`acea099`](https://github.com/sushi-labs/sushi/commit/acea099628d970d80d408646963882d72a582d76) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Update the Launchpad V2 factory address on Arc.

## 7.3.9

### Patch Changes

- [#530](https://github.com/sushi-labs/sushi/pull/530) [`12f22c7`](https://github.com/sushi-labs/sushi/commit/12f22c7ac69bf2f92ea0e6f85cd15c3593e11f5a) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Update the EURC token address on Arc.

## 7.3.8

### Patch Changes

- [#528](https://github.com/sushi-labs/sushi/pull/528) [`47eb536`](https://github.com/sushi-labs/sushi/commit/47eb53693c8981af176aff55a73367833a1b4c02) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add CIRBTC token configuration and use it instead of USDC as the default quote currency on Arc.

## 7.3.7

### Patch Changes

- [#527](https://github.com/sushi-labs/sushi/pull/527) [`c07260b`](https://github.com/sushi-labs/sushi/commit/c07260b6e820bd9f4ea9f6bb9c1804f4597ad982) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add SushiSwap V2 and V3 subgraph URLs for Arc.

- [#527](https://github.com/sushi-labs/sushi/pull/527) [`c07260b`](https://github.com/sushi-labs/sushi/commit/c07260b6e820bd9f4ea9f6bb9c1804f4597ad982) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add SushiSwap V2 and V3 deployment addresses on Arc, along with swap API support, fee collector addresses, the operations multisig, and Red Snwapper support.

- [#525](https://github.com/sushi-labs/sushi/pull/525) [`f91f39e`](https://github.com/sushi-labs/sushi/commit/f91f39e4778cc3027d8618eb0b9b2b68f6067414) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add SushiSwap V4 deployment addresses for Arc.

- [#527](https://github.com/sushi-labs/sushi/pull/527) [`c07260b`](https://github.com/sushi-labs/sushi/commit/c07260b6e820bd9f4ea9f6bb9c1804f4597ad982) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add the CoinGecko Arc token list to the default token lists and configure the Launchpad V2 factory deployment on Arc.

## 7.3.6

### Patch Changes

- [#522](https://github.com/sushi-labs/sushi/pull/522) [`af26318`](https://github.com/sushi-labs/sushi/commit/af2631828ace8e66ab3af0bddff1090cca2561c7) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Update the Arc block explorer URL.

## 7.3.5

### Patch Changes

- [#520](https://github.com/sushi-labs/sushi/pull/520) [`4fea818`](https://github.com/sushi-labs/sushi/commit/4fea818ec6f83014629cedf3af9a2cba74b9be8c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add EURC token configuration for Arc.

## 7.3.4

### Patch Changes

- [#517](https://github.com/sushi-labs/sushi/pull/517) [`41a1d04`](https://github.com/sushi-labs/sushi/commit/41a1d043ea8007109accf707319a6fe4a093b14e) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add Arc to the EVM chain registry.

- [#514](https://github.com/sushi-labs/sushi/pull/514) [`30b5240`](https://github.com/sushi-labs/sushi/commit/30b5240d3bea9c3d04f49b6f06155cc10944131a) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Compute `Price.getQuote` with exact `bigint` arithmetic instead of collapsing the
  price to a double, so quotes are never rounded up past the true value and
  high-precision prices no longer overflow to `Infinity`/`NaN`. Getting a quote
  from a price built with a zero base amount now throws a descriptive error.

## 7.3.3

### Patch Changes

- [#513](https://github.com/sushi-labs/sushi/pull/513) [`8bc490b`](https://github.com/sushi-labs/sushi/commit/8bc490be63a46df4e737ace06c09a7772580c75a) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - add Stellar USDT0 token configuration and use it as the default quote currency

- [#511](https://github.com/sushi-labs/sushi/pull/511) [`aeac17c`](https://github.com/sushi-labs/sushi/commit/aeac17c0ca85fd9d7c2c351d67e31503527d08e2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - add newly supported token security chains

## 7.3.2

### Patch Changes

- [#510](https://github.com/sushi-labs/sushi/pull/510) [`cd0666f`](https://github.com/sushi-labs/sushi/commit/cd0666f11e0e0965ca36ac2b312a0093df403364) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove unused observation index and global fee growth fields from the SushiSwap V3 pool type.

- [#506](https://github.com/sushi-labs/sushi/pull/506) [`20b0aea`](https://github.com/sushi-labs/sushi/commit/20b0aeafdf54dd817f568d0f2d0bf1573fda995c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Update the Robinhood Chain block explorer to Robinscan.

- [#507](https://github.com/sushi-labs/sushi/pull/507) [`a6cd6fa`](https://github.com/sushi-labs/sushi/commit/a6cd6fab274efc7e89aee4ee8fd3712fe2c55e87) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add SushiSwap V4 CL deployment configuration and ABI fragments for the initial nine-chain launch, including Sepolia.

## 7.3.1

### Patch Changes

- [#504](https://github.com/sushi-labs/sushi/pull/504) [`b3a1518`](https://github.com/sushi-labs/sushi/commit/b3a151836228b205a80009ea4a6b02db4a6b327f) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add namespace-specific and generic address equality helpers.

- [#502](https://github.com/sushi-labs/sushi/pull/502) [`5042a5a`](https://github.com/sushi-labs/sushi/commit/5042a5aaa54359e88c4b254a58068262a63dd5d1) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add the Launchpad V1 feature, contract ABI fragments, and Robinhood subgraph
  configuration.

## 7.3.0

### Minor Changes

- [#499](https://github.com/sushi-labs/sushi/pull/499) [`5f61991`](https://github.com/sushi-labs/sushi/commit/5f619914a521d1efec22f8e68c2441ea255cbcf8) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove the Katana blocks subgraph configuration.

## 7.2.1

### Patch Changes

- [#497](https://github.com/sushi-labs/sushi/pull/497) [`f2c2de3`](https://github.com/sushi-labs/sushi/commit/f2c2de3abf634e548e0c8b1ff0b25a328008c893) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add Sushi token to robinhood default base

## 7.2.0

### Minor Changes

- [#495](https://github.com/sushi-labs/sushi/pull/495) [`0b4562e`](https://github.com/sushi-labs/sushi/commit/0b4562e77abd2e5e47bbb9692121a6aefaa6b162) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Allow `Amount` to carry application-defined currency types.

  `BaseCurrency` now supports string or numeric identifiers while continuing to
  default to `ChainId`. `Amount`, `Price`, and `subtractSlippage` accept the new
  `AnyCurrency` contract, and amount serialization preserves an external
  currency's serialized type. Blockchain-specific APIs and the `Currency` type
  remain constrained to executable Sushi chain IDs.

  Application-defined currencies implement `wrap()` like existing currencies and
  may return themselves when no wrapped representation is needed.

## 7.1.1

### Patch Changes

- [#493](https://github.com/sushi-labs/sushi/pull/493) [`2b27d12`](https://github.com/sushi-labs/sushi/commit/2b27d12ee5480e644e6b7bef64ef072799f61f4f) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add subgraph chainId types and guards

## 7.1.0

### Minor Changes

- [#484](https://github.com/sushi-labs/sushi/pull/484) [`c74a93d`](https://github.com/sushi-labs/sushi/commit/c74a93dcbbcdd4ad9d4b86669880f182dcaeb680) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Add SushiSwap V2 and V3 support for Robinhood Chain

## 7.0.1

### Patch Changes

- [#490](https://github.com/sushi-labs/sushi/pull/490) [`df96b80`](https://github.com/sushi-labs/sushi/commit/df96b80ed96a37f73b19ab5c2962a76e079f94dc) Thanks [@Okavango](https://github.com/Okavango)! - robinhood chain was added

## 7.0.0

### Major Changes

- [#487](https://github.com/sushi-labs/sushi/pull/487) [`d29984b`](https://github.com/sushi-labs/sushi/commit/d29984b4e88b3b691f9bd6c5106b15cace6b9d6c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Validate swap and quote request parameters and express integration fees as
  fractional numbers instead of bigint values. Quote requests no longer accept a
  fee receiver.

  Add generic chain and currency serialization helpers, update Solana address
  support, and remove the accidental `@uniswap/token-lists` re-exports.

  Support TypeScript 7 while retaining the TypeScript 6 compatibility API for
  documentation and test tooling.

## 6.7.1

### Patch Changes

- [#485](https://github.com/sushi-labs/sushi/pull/485) [`61213c0`](https://github.com/sushi-labs/sushi/commit/61213c0427ff4643d115e6ea33b0e6514217357e) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add human-readable `Price.fromHuman` and `Price.tryFromHuman` constructors and
  format `Fraction` and `Price` values without floating-point precision loss.

## 6.7.0

### Minor Changes

- [#480](https://github.com/sushi-labs/sushi/pull/480) [`e85a74a`](https://github.com/sushi-labs/sushi/commit/e85a74af66b4f4e143732dbf77a849aad6035b68) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add Zod address validators for SVM, MVM, and Stellar.

### Patch Changes

- [#483](https://github.com/sushi-labs/sushi/pull/483) [`925d80e`](https://github.com/sushi-labs/sushi/commit/925d80e3d03e917a7d3e42f8bed328d86e8778f2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Return chain contract address types from getNativeAddress.

- [#483](https://github.com/sushi-labs/sushi/pull/483) [`925d80e`](https://github.com/sushi-labs/sushi/commit/925d80e3d03e917a7d3e42f8bed328d86e8778f2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Preserve branded SVM address types when parsing token IDs.

- [#481](https://github.com/sushi-labs/sushi/pull/481) [`2b4d4d8`](https://github.com/sushi-labs/sushi/commit/2b4d4d86a3cb0e71b553ad9372958651306f3a18) Thanks [@LufyCZ](https://github.com/LufyCZ)! - formatNumber fixes

## 6.6.11

### Patch Changes

- [#473](https://github.com/sushi-labs/sushi/pull/473) [`419248b6`](https://github.com/sushi-labs/sushi/commit/419248b6b043d870379624500fa5e17754c97818) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Allow generic token factory inputs to use addresses derived from their chain id and keep generic token/native currency types assignable to generic currency types.

## 6.6.10

### Patch Changes

- [#470](https://github.com/sushi-labs/sushi/pull/470) [`5b072ccb`](https://github.com/sushi-labs/sushi/commit/5b072ccb221a802e700df11b1e55b23b259a0212) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Allow generic token factory inputs to use addresses derived from their chain id and keep native currency factory return types assignable to generic currency types.

## 6.6.9

### Patch Changes

- [#467](https://github.com/sushi-labs/sushi/pull/467) [`b195fa3`](https://github.com/sushi-labs/sushi/commit/b195fa3b47cd54ced49218ea41974e237a266fe2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Allow generic token factory inputs to use addresses derived from their chain id.

## 6.6.8

### Patch Changes

- [#464](https://github.com/sushi-labs/sushi/pull/464) [`14c7dd7`](https://github.com/sushi-labs/sushi/commit/14c7dd75e988850a6863ddb604d4b07478d5f6b9) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add generic currency factory helpers for native currencies and tokens.

- [#463](https://github.com/sushi-labs/sushi/pull/463) [`a5bf8c5`](https://github.com/sushi-labs/sushi/commit/a5bf8c5cd2389d3586246052a74e5eed4b5178f2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Use Goldsky-hosted Katana V2 and V3 subgraphs.

## 6.6.7

### Patch Changes

- [#461](https://github.com/sushi-labs/sushi/pull/461) [`a5dfb05d`](https://github.com/sushi-labs/sushi/commit/a5dfb05d15c090fe944c6c8c078294393ab90e51) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Preserve address subtypes and allow normalizeAddress to infer chains by address format.

## 6.6.6

### Patch Changes

- [#458](https://github.com/sushi-labs/sushi/pull/458) [`cce4818`](https://github.com/sushi-labs/sushi/commit/cce4818753ae966959180e0a833254a651474e4c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add a general Stellar address validator for account and contract addresses.

## 6.6.5

### Patch Changes

- [#456](https://github.com/sushi-labs/sushi/pull/456) [`fd51919`](https://github.com/sushi-labs/sushi/commit/fd519190469b9c95b1368f2a8747dad7fea5f94a) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix SVM native address declaration emit to use the public address type.

## 6.6.4

### Patch Changes

- [#454](https://github.com/sushi-labs/sushi/pull/454) [`12f8cd83`](https://github.com/sushi-labs/sushi/commit/12f8cd83a6429d55f922ad782acf87df4680ad71) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add optional collect minimum amount tolerance to SushiSwap V3 position manager calldata generation.

## 6.6.3

### Patch Changes

- [#452](https://github.com/sushi-labs/sushi/pull/452) [`bc0b9561`](https://github.com/sushi-labs/sushi/commit/bc0b9561fd1612d64b4c7f08a0ee25e09e97a1cf) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Type `StellarToken` issuer as `StellarAccountAddress` instead of `StellarAddress`. Stellar Classic asset issuers are always Ed25519 accounts (G-prefix), never Soroban contracts.

## 6.6.2

### Patch Changes

- [#450](https://github.com/sushi-labs/sushi/pull/450) [`2ee0adb6`](https://github.com/sushi-labs/sushi/commit/2ee0adb63a7b3c6fedf1a123da268928322d31ff) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Type `StellarToken` address as `StellarContractAddress` instead of `StellarAddress`.

## 6.6.1

### Patch Changes

- [#448](https://github.com/sushi-labs/sushi/pull/448) [`c4b331f6`](https://github.com/sushi-labs/sushi/commit/c4b331f67f692df91bbbb626dc3f3c9977c4b32a) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update graph key

## 6.6.0

### Minor Changes

- [#446](https://github.com/sushi-labs/sushi/pull/446) [`ae882319`](https://github.com/sushi-labs/sushi/commit/ae882319cda25baba44c1e4d0b5cf0e6662a2534) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - stellar currency config

## 6.5.5

### Patch Changes

- [#442](https://github.com/sushi-labs/sushi/pull/442) [`1aa8ed3`](https://github.com/sushi-labs/sushi/commit/1aa8ed369a36f3af7823f5e67c326e417689041d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Stellar Address Types

## 6.5.4

### Patch Changes

- [#432](https://github.com/sushi-labs/sushi/pull/432) [`03feee36`](https://github.com/sushi-labs/sushi/commit/03feee366cc5daff36e18e4a9c08d985326ab48c) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - additional megaeth config

## 6.5.3

### Patch Changes

- [#438](https://github.com/sushi-labs/sushi/pull/438) [`5c1582e6`](https://github.com/sushi-labs/sushi/commit/5c1582e65daf8d3454da3765febd0a76d4e590ca) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update Katana Blocks Subgraph

## 6.5.2

### Patch Changes

- [#435](https://github.com/sushi-labs/sushi/pull/435) [`eda89642`](https://github.com/sushi-labs/sushi/commit/eda89642284dffd94660081920435c6bafcc87c7) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update stellar functions

## 6.5.1

### Patch Changes

- [#429](https://github.com/sushi-labs/sushi/pull/429) [`7290cd1d`](https://github.com/sushi-labs/sushi/commit/7290cd1dd42ab4fd3d0bca9d11d1d3ad933b7b8a) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add steer types

## 6.5.0

### Minor Changes

- [#426](https://github.com/sushi-labs/sushi/pull/426) [`1e7deafe`](https://github.com/sushi-labs/sushi/commit/1e7deafefb044928eb8d0904d1ca514417654401) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Remove tvm, kvm, deprecate multiple evm AMMs

## 6.4.13

### Patch Changes

- [#424](https://github.com/sushi-labs/sushi/pull/424) [`9eb653c3`](https://github.com/sushi-labs/sushi/commit/9eb653c3162dae7d90a34f341973d4ec08266268) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Loosen getChainById types

## 6.4.12

### Patch Changes

- [#422](https://github.com/sushi-labs/sushi/pull/422) [`2e53058e`](https://github.com/sushi-labs/sushi/commit/2e53058e092d83909d35b4edd8bcad82a1aa22f5) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update xlayer chain name

## 6.4.11

### Patch Changes

- [#419](https://github.com/sushi-labs/sushi/pull/419) [`33e26153`](https://github.com/sushi-labs/sushi/commit/33e261538244a4f02c1a92665a64240259cf2c6a) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add xlayer config

## 6.4.10

### Patch Changes

- [#417](https://github.com/sushi-labs/sushi/pull/417) [`a618a95`](https://github.com/sushi-labs/sushi/commit/a618a95568c544384d02865531f2f93073deb348) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - additional megaeth token config

## 6.4.9

### Patch Changes

- [#415](https://github.com/sushi-labs/sushi/pull/415) [`5de7804`](https://github.com/sushi-labs/sushi/commit/5de78043210f569b7bcd955ace36c7aef14eaebb) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add megaeth config

## 6.4.8

### Patch Changes

- [#412](https://github.com/sushi-labs/sushi/pull/412) [`4aae5c6`](https://github.com/sushi-labs/sushi/commit/4aae5c6c6a2aee6fbb46b65223636f903a4e8724) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Force @solana/addresses install

## 6.4.7

### Patch Changes

- [#410](https://github.com/sushi-labs/sushi/pull/410) [`9c9b70f`](https://github.com/sushi-labs/sushi/commit/9c9b70f65b7c973a87c886d46e31e7f43e790134) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Generic WNativeSupported

## 6.4.6

### Patch Changes

- [#408](https://github.com/sushi-labs/sushi/pull/408) [`5016a17`](https://github.com/sushi-labs/sushi/commit/5016a172b349494f5560d661bf2bc46ccaa90ecb) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Extend generic support, nativeAddress -> evmNativeAddress

## 6.4.5

### Patch Changes

- [#406](https://github.com/sushi-labs/sushi/pull/406) [`985b32c`](https://github.com/sushi-labs/sushi/commit/985b32c8e957e7bc0de231921524f45925761440) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add for-chain types

## 6.4.4

### Patch Changes

- [#404](https://github.com/sushi-labs/sushi/pull/404) [`e7d1a04`](https://github.com/sushi-labs/sushi/commit/e7d1a04167ee6a1586cb46253f85d4e61c922196) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix imports in AddressFor

## 6.4.3

### Patch Changes

- [#402](https://github.com/sushi-labs/sushi/pull/402) [`38999a0`](https://github.com/sushi-labs/sushi/commit/38999a0c54d3144d5b2b136f418fa17898b0f91d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add the AddressFor type

## 6.4.2

### Patch Changes

- [#400](https://github.com/sushi-labs/sushi/pull/400) [`ae61fee`](https://github.com/sushi-labs/sushi/commit/ae61fee680c28a624c46e8976ab47f82f0a41ef3) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fix svm getTokenUrl

## 6.4.1

### Patch Changes

- [#398](https://github.com/sushi-labs/sushi/pull/398) [`44210ef`](https://github.com/sushi-labs/sushi/commit/44210effe6b3fdb0231375aff51dedbcdbdc564c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix Solana token map export

## 6.4.0

### Minor Changes

- [#393](https://github.com/sushi-labs/sushi/pull/393) [`8dac62e`](https://github.com/sushi-labs/sushi/commit/8dac62ef9cf0587b3aa365872ee884881ec33f4d) Thanks [@Ty-Sir](https://github.com/Ty-Sir)! - Initial Solana support

## 6.3.1

### Patch Changes

- [#394](https://github.com/sushi-labs/sushi/pull/394) [`999022e`](https://github.com/sushi-labs/sushi/commit/999022e27b67b1d1702e1a42edb159ab28485e3a) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Fix Stellar exports

- [#395](https://github.com/sushi-labs/sushi/pull/395) [`24c2219`](https://github.com/sushi-labs/sushi/commit/24c2219f68c9a77b556eaa010e0e87bfc540f60c) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Fix stellar exports

## 6.3.0

### Minor Changes

- [#390](https://github.com/sushi-labs/sushi/pull/390) [`8ec5b3d`](https://github.com/sushi-labs/sushi/commit/8ec5b3d478f68f2c305c4d620b8260ded05104ec) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add stellar

## 6.2.19

### Patch Changes

- [#386](https://github.com/sushi-labs/sushi/pull/386) [`718399e`](https://github.com/sushi-labs/sushi/commit/718399e44e26ec39bf6c6438c645ddaa40286b3f) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update monad explorer

## 6.2.18

### Patch Changes

- [#382](https://github.com/sushi-labs/sushi/pull/382) [`eecd6fc`](https://github.com/sushi-labs/sushi/commit/eecd6fc59d6f606cafa3b1cd03eedbeeb0017414) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add new v3 fee tiers to katana

## 6.2.17

### Patch Changes

- [#381](https://github.com/sushi-labs/sushi/pull/381) [`1d4e713`](https://github.com/sushi-labs/sushi/commit/1d4e71383f397e4fd74b02a236d2d18579121e9d) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add monad config

## 6.2.16

### Patch Changes

- [#379](https://github.com/sushi-labs/sushi/pull/379) [`18fc88a`](https://github.com/sushi-labs/sushi/commit/18fc88ae47255c2916e7fc9537fb4b18ed032d9a) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - cleanup unused dependencies

## 6.2.15

### Patch Changes

- [#376](https://github.com/sushi-labs/sushi/pull/376) [`934c524`](https://github.com/sushi-labs/sushi/commit/934c5243e913a03392528d42507860e8aceef8f9) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - remove unused date-fns dependency

## 6.2.14

### Patch Changes

- [#374](https://github.com/sushi-labs/sushi/pull/374) [`d9d6d7a`](https://github.com/sushi-labs/sushi/commit/d9d6d7aec1d9a41311cc90d6d59603030660cad0) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update drpc url

## 6.2.13

### Patch Changes

- [#372](https://github.com/sushi-labs/sushi/pull/372) [`875a19c`](https://github.com/sushi-labs/sushi/commit/875a19c2ceb5795039e5129cd90734a52174a7ea) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fix roundString bug

## 6.2.12

### Patch Changes

- [#369](https://github.com/sushi-labs/sushi/pull/369) [`c974327`](https://github.com/sushi-labs/sushi/commit/c9743278e182d6cedf09bf41fca358e8b6d02acd) Thanks [@danielr18](https://github.com/danielr18)! - update Blade subgraph URLs

## 6.2.11

### Patch Changes

- [#365](https://github.com/sushi-labs/sushi/pull/365) [`b2d44c1`](https://github.com/sushi-labs/sushi/commit/b2d44c1ff3bd741b1cd9ea38058a3f3d025eb98f) Thanks [@danielr18](https://github.com/danielr18)! - update Blade subgraphs for Arbitrum and Mantle. Add BSC as supported chain

## 6.2.10

### Patch Changes

- [#366](https://github.com/sushi-labs/sushi/pull/366) [`f1fb9fc`](https://github.com/sushi-labs/sushi/commit/f1fb9fcd738c864105ecd607c2eca191154ac33d) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add bokuto config

## 6.2.9

### Patch Changes

- [#362](https://github.com/sushi-labs/sushi/pull/362) [`f5e7ffe`](https://github.com/sushi-labs/sushi/commit/f5e7ffecdecc1a3e0871840df45b3b1f7ca07b13) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Move fuse to deprecated sushiswapv2

## 6.2.8

### Patch Changes

- [#360](https://github.com/sushi-labs/sushi/pull/360) [`6ac5537`](https://github.com/sushi-labs/sushi/commit/6ac5537e067d3f1da832966313c835ebb5fb5b35) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Move fuse to deprecated sushiswapv3

## 6.2.7

### Patch Changes

- [#356](https://github.com/sushi-labs/sushi/pull/356) [`b3f868f`](https://github.com/sushi-labs/sushi/commit/b3f868f2003a1a3cc61d512e742053748dd6a3cd) Thanks [@solidityteam](https://github.com/solidityteam)! - Change to the Kadena block explorer

## 6.2.6

### Patch Changes

- [#357](https://github.com/sushi-labs/sushi/pull/357) [`ad767a5`](https://github.com/sushi-labs/sushi/commit/ad767a5cdb2ac79370b8d7c0b9c4ec0fe1cd58bf) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fuse config

## 6.2.5

### Patch Changes

- [#353](https://github.com/sushi-labs/sushi/pull/353) [`13415e8`](https://github.com/sushi-labs/sushi/commit/13415e8b023bb45cd93a0215247880503f587eae) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add V3 Position Helper addresses and abis

## 6.2.4

### Patch Changes

- [#350](https://github.com/sushi-labs/sushi/pull/350) [`9c5b9f2`](https://github.com/sushi-labs/sushi/commit/9c5b9f2ce147c771ec9d3faa394444473fd63a93) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - bump viem pkg

## 6.2.3

### Patch Changes

- [#348](https://github.com/sushi-labs/sushi/pull/348) [`19c6a10`](https://github.com/sushi-labs/sushi/commit/19c6a1072b712e1534655c5ebae506faa25b0265) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - abi cleanup

## 6.2.2

### Patch Changes

- [#345](https://github.com/sushi-labs/sushi/pull/345) [`590cabb`](https://github.com/sushi-labs/sushi/commit/590cabb548e914643525da8e8baebc8d5ad9031f) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - remove routeprocessor config

## 6.2.1

### Patch Changes

- [`6488f0f`](https://github.com/sushi-labs/sushi/commit/6488f0fb69665d162ee123b8f805b664c3765a98) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Export evm/api/types

## 6.2.0

### Minor Changes

- [#334](https://github.com/sushi-labs/sushi/pull/334) [`19822a2`](https://github.com/sushi-labs/sushi/commit/19822a25c9c992aaf8f42716731dee78843b9291) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - migrate to zod v4

## 6.1.15

### Patch Changes

- [#342](https://github.com/sushi-labs/sushi/pull/342) [`3631474`](https://github.com/sushi-labs/sushi/commit/36314741c46a058177dea64635c33eefd8eab322) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove approved metadata

## 6.1.14

### Patch Changes

- [#339](https://github.com/sushi-labs/sushi/pull/339) [`1b2d052`](https://github.com/sushi-labs/sushi/commit/1b2d0522f3677d5a9c7e98fa3f8359f6748f9920) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update token config

## 6.1.13

### Patch Changes

- [#337](https://github.com/sushi-labs/sushi/pull/337) [`6e84284`](https://github.com/sushi-labs/sushi/commit/6e842849a52e047770908b018f37e53a7ae79f05) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update token config

## 6.1.12

### Patch Changes

- [#335](https://github.com/sushi-labs/sushi/pull/335) [`971edbc`](https://github.com/sushi-labs/sushi/commit/971edbc0ed32b35cdf20cbcaade74be961351c16) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add plasma chain config

## 6.1.11

### Patch Changes

- [#332](https://github.com/sushi-labs/sushi/pull/332) [`a19db38`](https://github.com/sushi-labs/sushi/commit/a19db38779e3e9894bff03c3335fc10339f4cb77) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove pact decimal

## 6.1.10

### Patch Changes

- [#330](https://github.com/sushi-labs/sushi/pull/330) [`94ee1d1`](https://github.com/sushi-labs/sushi/commit/94ee1d1c06447c664d3a67a281fe5f35c0a37e6b) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - sepolia config

## 6.1.9

### Patch Changes

- [#328](https://github.com/sushi-labs/sushi/pull/328) [`7012bfd`](https://github.com/sushi-labs/sushi/commit/7012bfda9231907a93c9bc945f7b7b847573a2a3) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix string format export

## 6.1.8

### Patch Changes

- [#326](https://github.com/sushi-labs/sushi/pull/326) [`543f855`](https://github.com/sushi-labs/sushi/commit/543f85512fa0db6bfa3b4b435ab28dd5a5ce795b) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Formatters for kvm

## 6.1.7

### Patch Changes

- [#324](https://github.com/sushi-labs/sushi/pull/324) [`7b68827`](https://github.com/sushi-labs/sushi/commit/7b68827111c8863d944206a09dc9eb0130986bbd) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update price constructor

## 6.1.6

### Patch Changes

- [#322](https://github.com/sushi-labs/sushi/pull/322) [`61dff92`](https://github.com/sushi-labs/sushi/commit/61dff92b11b22dfb0a08c147715e69e1d0c70b75) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - minor chain id fixes

## 6.1.5

### Patch Changes

- [#319](https://github.com/sushi-labs/sushi/pull/319) [`a81d238`](https://github.com/sushi-labs/sushi/commit/a81d2387c43ebbfaf44273c1994ceb367ccefc02) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix Percent math

## 6.1.4

### Patch Changes

- [#316](https://github.com/sushi-labs/sushi/pull/316) [`7ee1d2c`](https://github.com/sushi-labs/sushi/commit/7ee1d2c850a29292f86c52d1821eb3ff1278b1d3) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Keep KvmToken address case

## 6.1.3

### Patch Changes

- [#313](https://github.com/sushi-labs/sushi/pull/313) [`ddad134`](https://github.com/sushi-labs/sushi/commit/ddad134898970d65690c4da0691e86676dfffce5) Thanks [@LufyCZ](https://github.com/LufyCZ)! - ToSignificant integer rounding

## 6.1.2

### Patch Changes

- [#311](https://github.com/sushi-labs/sushi/pull/311) [`e5e28b8`](https://github.com/sushi-labs/sushi/commit/e5e28b84e7a9d0fa8d90a7ef5d1d09c1b490fd93) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update remaining RP9_1 addresses

## 6.1.1

### Patch Changes

- [#308](https://github.com/sushi-labs/sushi/pull/308) [`bf09cca`](https://github.com/sushi-labs/sushi/commit/bf09cca9d850a5309e2b8ac91f3fec56c118e08c) Thanks [@danielr18](https://github.com/danielr18)! - Use Blade subgraph ids for Base, Katana, Optimism

## 6.1.0

### Minor Changes

- [#305](https://github.com/sushi-labs/sushi/pull/305) [`1633e34`](https://github.com/sushi-labs/sushi/commit/1633e340e9a5b024311e0e1d606e8990823aa0f0) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add exports for kvm (kadena)

## 6.0.28

### Patch Changes

- [#303](https://github.com/sushi-labs/sushi/pull/303) [`4326d1f`](https://github.com/sushi-labs/sushi/commit/4326d1f7d86ef5ac7288989b6e19cb18eb3a9b79) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RouteProcessor9_1 config

## 6.0.27

### Patch Changes

- [#301](https://github.com/sushi-labs/sushi/pull/301) [`c139b01`](https://github.com/sushi-labs/sushi/commit/c139b01e14bf9b9cd6dad474d4b0d4c6e6faf01d) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add additional stablecoins to berachain config

## 6.0.26

### Patch Changes

- [#299](https://github.com/sushi-labs/sushi/pull/299) [`3403fd5`](https://github.com/sushi-labs/sushi/commit/3403fd51a852fc100ea9b8f8fb10635e9fd83057) Thanks [@danielr18](https://github.com/danielr18)! - Update Blade subgraphs for Base and Katana

## 6.0.25

### Patch Changes

- [#297](https://github.com/sushi-labs/sushi/pull/297) [`8c6dcb3`](https://github.com/sushi-labs/sushi/commit/8c6dcb3c20fd4e517d24344fe87102a3a19db430) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Update linea token list

## 6.0.24

### Patch Changes

- [#295](https://github.com/sushi-labs/sushi/pull/295) [`a830e52`](https://github.com/sushi-labs/sushi/commit/a830e52b03498cc3edd984e5fd6aa8858a408e9f) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Cleanup subgraph urls

- [#275](https://github.com/sushi-labs/sushi/pull/275) [`e76ef8d`](https://github.com/sushi-labs/sushi/commit/e76ef8d7a550a101973532a094f09c722e52263d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Metadata serialization for currencies

## 6.0.23

### Patch Changes

- [#292](https://github.com/sushi-labs/sushi/pull/292) [`fdc2522`](https://github.com/sushi-labs/sushi/commit/fdc25220ed735ca1257ff09926894629bc461a68) Thanks [@danielr18](https://github.com/danielr18)! - Add Blade protocol

## 6.0.22

### Patch Changes

- [`2a17c08`](https://github.com/sushi-labs/sushi/commit/2a17c0888c086baa0606f7ec9afb1525add81c5d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix toSignificant roundup

## 6.0.21

### Patch Changes

- [`bbd0811`](https://github.com/sushi-labs/sushi/commit/bbd0811f59c7817cfcab542c277e6bc33f5e8907) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix toSignificant

## 6.0.20

### Patch Changes

- [#288](https://github.com/sushi-labs/sushi/pull/288) [`3571a4b`](https://github.com/sushi-labs/sushi/commit/3571a4b57bfa9bac7edc181aac6577d96c7f3397) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - rename ExtractorSupportedChainId -> SwapApiSupportedChainId

## 6.0.19

### Patch Changes

- [`4736aff`](https://github.com/sushi-labs/sushi/commit/4736aff477942803e4aeaf0dfea0219250285110) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Make ChainId a number for getChainIdAddressFromId

## 6.0.18

### Patch Changes

- [`214b188`](https://github.com/sushi-labs/sushi/commit/214b1886ef328cd9f9b76e00f29712fe066a2c16) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Easier native address handling

## 6.0.17

### Patch Changes

- [`eeb894d`](https://github.com/sushi-labs/sushi/commit/eeb894db20144181509aa1c2291cb94d2dd197c2) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Enfore lowercase ids

## 6.0.16

### Patch Changes

- [#283](https://github.com/sushi-labs/sushi/pull/283) [`23960ac`](https://github.com/sushi-labs/sushi/commit/23960acf86c187337738ad499b3d1784979e6b3b) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fix cjs

## 6.0.15

### Patch Changes

- [#281](https://github.com/sushi-labs/sushi/pull/281) [`8946a9d`](https://github.com/sushi-labs/sushi/commit/8946a9d39f4555ae6507500188c582079674f4f1) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Remove outdated token lists

## 6.0.14

### Patch Changes

- [#279](https://github.com/sushi-labs/sushi/pull/279) [`dba8be2`](https://github.com/sushi-labs/sushi/commit/dba8be29e99b3198e078360efc3e724ca8c9326c) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add berachain config

## 6.0.13

### Patch Changes

- [#277](https://github.com/sushi-labs/sushi/pull/277) [`07ca891`](https://github.com/sushi-labs/sushi/commit/07ca891776c66cfe7b9290d5ebadec8550f11b3d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix stringToFixed's toSignificant

- [#276](https://github.com/sushi-labs/sushi/pull/276) [`3170cc5`](https://github.com/sushi-labs/sushi/commit/3170cc57546ab52d40c8c0ade91c61704ac26e81) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix package.json exports

## 6.0.12

### Patch Changes

- [#273](https://github.com/sushi-labs/sushi/pull/273) [`77179e7`](https://github.com/sushi-labs/sushi/commit/77179e7ecbd4169a1de53859d963271d56c7fb52) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix NonfungiblePositionManager collect

## 6.0.11

### Patch Changes

- [#271](https://github.com/sushi-labs/sushi/pull/271) [`37ce5c9`](https://github.com/sushi-labs/sushi/commit/37ce5c95035e6a27b931282fb6574f4d52f79c7d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add RP7 address for Katana

## 6.0.10

### Patch Changes

- [#264](https://github.com/sushi-labs/sushi/pull/264) [`8a6c403`](https://github.com/sushi-labs/sushi/commit/8a6c403971ff964c6c3c34f2109206a745419da3) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Increase precision for strings passed to numberToFixed

- [#268](https://github.com/sushi-labs/sushi/pull/268) [`4387fc0`](https://github.com/sushi-labs/sushi/commit/4387fc0f8493883c7577e0a35dbef89037945139) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add RP9 to Katana

## 6.0.9

### Patch Changes

- [#265](https://github.com/sushi-labs/sushi/pull/265) [`ff76074`](https://github.com/sushi-labs/sushi/commit/ff76074180caf81e284128babaeddd1e799a3c31) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RP9 config

## 6.0.8

### Patch Changes

- [#262](https://github.com/sushi-labs/sushi/pull/262) [`df1b133`](https://github.com/sushi-labs/sushi/commit/df1b13306e10453bbaa16a540ebe1b145186215c) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add currancy->tryFromHuman

## 6.0.7

### Patch Changes

- [#259](https://github.com/sushi-labs/sushi/pull/259) [`cd4bfd5`](https://github.com/sushi-labs/sushi/commit/cd4bfd526be27651aaf14ac00435e302801d8665) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fix amount serialization

## 6.0.6

### Patch Changes

- [#257](https://github.com/sushi-labs/sushi/pull/257) [`2e62ba5`](https://github.com/sushi-labs/sushi/commit/2e62ba59e4536ff29b72045599ac8baadef72495) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update katana explorer

## 6.0.5

### Patch Changes

- [#255](https://github.com/sushi-labs/sushi/pull/255) [`33515e0`](https://github.com/sushi-labs/sushi/commit/33515e06ea6660fca3826be3eb594951b184d22d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix isSame function on BaseCurrency

## 6.0.4

### Patch Changes

- [#252](https://github.com/sushi-labs/sushi/pull/252) [`0d530ed`](https://github.com/sushi-labs/sushi/commit/0d530edb5f4c708c0177abca5817711c1df0db1d) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix Currency 'toJSON' type compatibility

## 6.0.3

### Patch Changes

- [#250](https://github.com/sushi-labs/sushi/pull/250) [`fe19aa7`](https://github.com/sushi-labs/sushi/commit/fe19aa725e2b2b49eb3cf65736231583edbbe05b) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Improve currency extensibility

## 6.0.2

### Patch Changes

- [#248](https://github.com/sushi-labs/sushi/pull/248) [`114a0ff`](https://github.com/sushi-labs/sushi/commit/114a0ff4bbed8094075dff456f01ec4b8c161457) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Loosen currency type to allow for simpler extensions

## 6.0.1

### Patch Changes

- [#246](https://github.com/sushi-labs/sushi/pull/246) [`0b6a723`](https://github.com/sushi-labs/sushi/commit/0b6a7236bc3bb0f0fad75e1687f8db89cf9fb01f) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fixed isNative/isToken type narrowing

## 6.0.0

### Major Changes

- [#204](https://github.com/sushi-labs/sushi/pull/204) [`deecd24`](https://github.com/sushi-labs/sushi/commit/deecd24d9e0753bd66aae01f1674da2703c4949d) Thanks [@matthewlilley](https://github.com/matthewlilley)! - Major refactor

## 5.1.30

### Patch Changes

- [#241](https://github.com/sushi-labs/sushi/pull/241) [`e7e6f0d`](https://github.com/sushi-labs/sushi/commit/e7e6f0d629b97aafc49600af8453560937b18547) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update weth on roostock

## 5.1.29

### Patch Changes

- [#239](https://github.com/sushi-labs/sushi/pull/239) [`80402ca`](https://github.com/sushi-labs/sushi/commit/80402ca326832784242d260b7e5091571f882279) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - patch katana name

## 5.1.28

### Patch Changes

- [#237](https://github.com/sushi-labs/sushi/pull/237) [`1da6a10`](https://github.com/sushi-labs/sushi/commit/1da6a10546ed0b72dc717ec7e2cd84eb20e65bd8) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update rootstock quote currency

## 5.1.27

### Patch Changes

- [#235](https://github.com/sushi-labs/sushi/pull/235) [`8e72811`](https://github.com/sushi-labs/sushi/commit/8e7281150ecf742d53c4c39e1ac98fd0144a7c26) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update hyperevm config

## 5.1.26

### Patch Changes

- [#233](https://github.com/sushi-labs/sushi/pull/233) [`afec953`](https://github.com/sushi-labs/sushi/commit/afec95393406978de22558075e53dd3400c75a14) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - remove unused evm network config

## 5.1.25

### Patch Changes

- [#231](https://github.com/sushi-labs/sushi/pull/231) [`26619c0`](https://github.com/sushi-labs/sushi/commit/26619c0768205ad621e2b79f1d5bb5f7ca30c114) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - usdt0 config

## 5.1.24

### Patch Changes

- [#229](https://github.com/sushi-labs/sushi/pull/229) [`3c5276d`](https://github.com/sushi-labs/sushi/commit/3c5276de5edfb50ecf4d8435cba8e51d9d32b3c9) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update hyperevm config

## 5.1.23

### Patch Changes

- [#223](https://github.com/sushi-labs/sushi/pull/223) [`214defd`](https://github.com/sushi-labs/sushi/commit/214defd9b5103c16882726481fb9b820a51b9f82) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RP8 config

## 5.1.22

### Patch Changes

- [#226](https://github.com/sushi-labs/sushi/pull/226) [`46697f2`](https://github.com/sushi-labs/sushi/commit/46697f2ce9d730c3e270c8cedbf71805edbb4872) Thanks [@danielr18](https://github.com/danielr18)! - Added Blade subgraph URLs

## 5.1.21

### Patch Changes

- [#224](https://github.com/sushi-labs/sushi/pull/224) [`d7fa054`](https://github.com/sushi-labs/sushi/commit/d7fa0540040854bac4346196266a7ce9c3f57365) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add Hemi network to merkl supported chain ids"

## 5.1.20

### Patch Changes

- [#221](https://github.com/sushi-labs/sushi/pull/221) [`379d75d`](https://github.com/sushi-labs/sushi/commit/379d75de74676fe5adb95151083b4b556e406590) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add AUSD to katana bases

## 5.1.19

### Patch Changes

- [#219](https://github.com/sushi-labs/sushi/pull/219) [`2908ff9`](https://github.com/sushi-labs/sushi/commit/2908ff9943920f5ebd01fe17ffa523e7455f6724) Thanks [@matthewlilley](https://github.com/matthewlilley)! - add usol as a base

## 5.1.18

### Patch Changes

- [#217](https://github.com/sushi-labs/sushi/pull/217) [`41ee257`](https://github.com/sushi-labs/sushi/commit/41ee257e3e40e745e03361c5609207c65efe9a48) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update katana merkl config

## 5.1.17

### Patch Changes

- [#215](https://github.com/sushi-labs/sushi/pull/215) [`453a1d4`](https://github.com/sushi-labs/sushi/commit/453a1d4dff863c74345766c3798767a7f8cf2585) Thanks [@danielr18](https://github.com/danielr18)! - Add Katana to Blade supported chains

## 5.1.16

### Patch Changes

- [#213](https://github.com/sushi-labs/sushi/pull/213) [`84ba4c8`](https://github.com/sushi-labs/sushi/commit/84ba4c8f514e177e0612c2bc4d67e048039d1561) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update katana token config

## 5.1.15

### Patch Changes

- [#211](https://github.com/sushi-labs/sushi/pull/211) [`7594e18`](https://github.com/sushi-labs/sushi/commit/7594e1849d1e0418ed572450d45473c90a727481) Thanks [@danielr18](https://github.com/danielr18)! - Add Mantle blocks subgraph

## 5.1.14

### Patch Changes

- [#207](https://github.com/sushi-labs/sushi/pull/207) [`86f7bd6`](https://github.com/sushi-labs/sushi/commit/86f7bd6d1c60fc7372a7a37b6620486e2ab4e5ea) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update Skale V3 Subgraph

## 5.1.13

### Patch Changes

- [#205](https://github.com/sushi-labs/sushi/pull/205) [`aebdc85`](https://github.com/sushi-labs/sushi/commit/aebdc8547969f930c81c7f6fcd555f0e7272c796) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update katana config

## 5.1.12

### Patch Changes

- [#202](https://github.com/sushi-labs/sushi/pull/202) [`cd990f8`](https://github.com/sushi-labs/sushi/commit/cd990f8c4bd5a090dae08388cfefcafe4c989f35) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update katana config

## 5.1.11

### Patch Changes

- [#200](https://github.com/sushi-labs/sushi/pull/200) [`cff9aad`](https://github.com/sushi-labs/sushi/commit/cff9aad6cf341551fc152d402d08e7b6fa484062) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add katana config

## 5.1.10

### Patch Changes

- [#193](https://github.com/sushi-labs/sushi/pull/193) [`3241d76`](https://github.com/sushi-labs/sushi/commit/3241d76bfae29e9f31ebcae15b9a25688f0b4ed0) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update Arbitrum blocks subgraph and V3 Base

## 5.1.9

### Patch Changes

- [#197](https://github.com/sushi-labs/sushi/pull/197) [`f162cbd`](https://github.com/sushi-labs/sushi/commit/f162cbdc12f4faa84f510bf95507f838baac8193) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - tatara config

## 5.1.8

### Patch Changes

- [#195](https://github.com/sushi-labs/sushi/pull/195) [`bdb7060`](https://github.com/sushi-labs/sushi/commit/bdb706062b474e4bc4b45a42b44085c4f6e7655a) Thanks [@matthewlilley](https://github.com/matthewlilley)! - rootstock routing config

- [#161](https://github.com/sushi-labs/sushi/pull/161) [`53f66bb`](https://github.com/sushi-labs/sushi/commit/53f66bbf5f3d8f054b34e533cc2a6586b843565e) Thanks [@LufyCZ](https://github.com/LufyCZ)! - ApiKey param for the swap function

## 5.1.7

### Patch Changes

- [#191](https://github.com/sushi-labs/sushi/pull/191) [`fc8ca4c`](https://github.com/sushi-labs/sushi/commit/fc8ca4c673d5dba414d0fde650153fd6729fc1e0) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add SolvBTC base to rootstock

## 5.1.6

### Patch Changes

- [#187](https://github.com/sushi-labs/sushi/pull/187) [`07b2d9b`](https://github.com/sushi-labs/sushi/commit/07b2d9b7af24fc625d5f9a4f0768082610c92746) Thanks [@matthewlilley](https://github.com/matthewlilley)! - drpc utility and fix quote & swap

## 5.1.5

### Patch Changes

- [#185](https://github.com/sushi-labs/sushi/pull/185) [`ae07786`](https://github.com/sushi-labs/sushi/commit/ae07786950e4f06c0e6d2ee6a4975ea5a58ff332) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update uniswap v3 config

## 5.1.4

### Patch Changes

- [#183](https://github.com/sushi-labs/sushi/pull/183) [`44b1884`](https://github.com/sushi-labs/sushi/commit/44b188469af6ddf73c5014fa16008c39d5c81576) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add gasPrice to getSwap result

## 5.1.3

### Patch Changes

- [#180](https://github.com/sushi-labs/sushi/pull/180) [`dc2f2d7`](https://github.com/sushi-labs/sushi/commit/dc2f2d715e7850bc08ead9e6acd431f0070c4ecc) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update Boba V3 subgraph

## 5.1.2

### Patch Changes

- [#178](https://github.com/sushi-labs/sushi/pull/178) [`9449c2a`](https://github.com/sushi-labs/sushi/commit/9449c2a407b7fb39d152adf20136e106bb463c9f) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update subgraph ids

## 5.1.1

### Patch Changes

- [#175](https://github.com/sushi-labs/sushi/pull/175) [`2c46ccf`](https://github.com/sushi-labs/sushi/commit/2c46ccf76044f4b38c4a1f1a668162013980714f) Thanks [@matthewlilley](https://github.com/matthewlilley)! - quote api example and sdk function

## 5.1.0

### Minor Changes

- [#173](https://github.com/sushi-labs/sushi/pull/173) [`a49b4c0`](https://github.com/sushi-labs/sushi/commit/a49b4c0dbc813e8646d610466803432cd44bad32) Thanks [@matthewlilley](https://github.com/matthewlilley)! - swap to v7

## 5.0.37

### Patch Changes

- [#171](https://github.com/sushi-labs/sushi/pull/171) [`e35deb0`](https://github.com/sushi-labs/sushi/commit/e35deb03960700f23248c1ac42a85a6d36219206) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fee collectors

## 5.0.36

### Patch Changes

- [#168](https://github.com/sushi-labs/sushi/pull/168) [`699374a`](https://github.com/sushi-labs/sushi/commit/699374ae218d5c77ddfdff610cbd0007b96a3263) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RP7 config

## 5.0.35

### Patch Changes

- [#166](https://github.com/sushi-labs/sushi/pull/166) [`78f17a5`](https://github.com/sushi-labs/sushi/commit/78f17a5b2c706cda3792cd8f72c426875cd1c002) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add V2/V3 deprecated chains, types and addresses

## 5.0.34

### Patch Changes

- [#164](https://github.com/sushi-labs/sushi/pull/164) [`10164f4`](https://github.com/sushi-labs/sushi/commit/10164f4812dcffef0847b931e3ab07b40b547c52) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Add VUSD to Hemi stable config

## 5.0.33

### Patch Changes

- [#162](https://github.com/sushi-labs/sushi/pull/162) [`a295e59`](https://github.com/sushi-labs/sushi/commit/a295e59cb66a47ab20923d449864faa6ccde5a7d) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update filecoin and rootstock subgraphs

## 5.0.32

### Patch Changes

- [#158](https://github.com/sushi-labs/sushi/pull/158) [`d9976bd`](https://github.com/sushi-labs/sushi/commit/d9976bd086b61b49244e649262982e14bc1cca97) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - remove Polygon zkEVM from Merkl config

## 5.0.31

### Patch Changes

- [#152](https://github.com/sushi-labs/sushi/pull/152) [`73ad5f5`](https://github.com/sushi-labs/sushi/commit/73ad5f58071e6ad9903342ce615952770ecffbc6) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update subgraph config

## 5.0.30

### Patch Changes

- [#155](https://github.com/sushi-labs/sushi/pull/155) [`05b14e4`](https://github.com/sushi-labs/sushi/commit/05b14e4da15e8e43fc14d9fd12937fabfbea0052) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - typo

## 5.0.29

### Patch Changes

- [#149](https://github.com/sushi-labs/sushi/pull/149) [`527dbb1`](https://github.com/sushi-labs/sushi/commit/527dbb11035fa916c4106846bad4429b7864609a) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update ThunderCore explorer

## 5.0.28

### Patch Changes

- [#144](https://github.com/sushi-labs/sushi/pull/144) [`84d08b7`](https://github.com/sushi-labs/sushi/commit/84d08b7f91aa38b3e68aa1a011336b0ee9482e54) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - USDe on ethereum

## 5.0.27

### Patch Changes

- [#142](https://github.com/sushi-labs/sushi/pull/142) [`9916579`](https://github.com/sushi-labs/sushi/commit/9916579153f4a3b2d87fefad4b29331221eae8d3) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update STABLES on BLAST

## 5.0.26

### Patch Changes

- [#138](https://github.com/sushi-labs/sushi/pull/138) [`a0a5e32`](https://github.com/sushi-labs/sushi/commit/a0a5e328b850436682740458747eea3025a93338) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Fix api package params

## 5.0.25

### Patch Changes

- [#136](https://github.com/sushi-labs/sushi/pull/136) [`e1216ee`](https://github.com/sushi-labs/sushi/commit/e1216eebf3d3faeb3770a49e4fcce33fd6956e54) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update api package to use v6

## 5.0.24

### Patch Changes

- [#134](https://github.com/sushi-labs/sushi/pull/134) [`9d809d4`](https://github.com/sushi-labs/sushi/commit/9d809d47189bb8bb4b98ead4540f3dcbff875f49) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - rename "Hemi Network" as "Hemi"

## 5.0.23

### Patch Changes

- [#130](https://github.com/sushi-labs/sushi/pull/130) [`bbaa2c6`](https://github.com/sushi-labs/sushi/commit/bbaa2c68f97858e9b1864b86b446bed1efe1fecd) Thanks [@danielr18](https://github.com/danielr18)! - Add blade chains

## 5.0.22

### Patch Changes

- [#131](https://github.com/sushi-labs/sushi/pull/131) [`f26a65a`](https://github.com/sushi-labs/sushi/commit/f26a65aa2f7da84c52c3870d40d61f11553c4048) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update Base V3 subgraph deployment ID

## 5.0.21

### Patch Changes

- [#126](https://github.com/sushi-labs/sushi/pull/126) [`5cae9d4`](https://github.com/sushi-labs/sushi/commit/5cae9d4f21ea647c74a6bb12d525ae256a0351dd) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RP6 and RedSnwapper on Sepolia

## 5.0.20

### Patch Changes

- [#122](https://github.com/sushi-labs/sushi/pull/122) [`f13cb58`](https://github.com/sushi-labs/sushi/commit/f13cb588275b29507238866ce143e357b07dabaf) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add rETH as a base token on skale

## 5.0.19

### Patch Changes

- [#120](https://github.com/sushi-labs/sushi/pull/120) [`008748f`](https://github.com/sushi-labs/sushi/commit/008748f08fc574a9c42440075cbba0acca9f5832) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Re-add version as referrer to swap request

## 5.0.18

### Patch Changes

- [#118](https://github.com/sushi-labs/sushi/pull/118) [`3c41990`](https://github.com/sushi-labs/sushi/commit/3c4199037534c4b120b6d03055198b9cef8594d1) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update rp6 addresses

## 5.0.17

### Patch Changes

- [#114](https://github.com/sushi-labs/sushi/pull/114) [`32482b9`](https://github.com/sushi-labs/sushi/commit/32482b96308ed6f7fb7600f1b1ca011818f717ff) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add rETH as a base token on SKALE

- [#36](https://github.com/sushi-labs/sushi/pull/36) [`544f931`](https://github.com/sushi-labs/sushi/commit/544f93186bbebb8c24f9436c5543262f5b12ea50) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add cronos, mantle, manta, and zkLink to TokenSecurityChainIds

## 5.0.16

### Patch Changes

- [`3946f9b`](https://github.com/sushi-labs/sushi/commit/3946f9bf306200109c8a92ce8715ecee9a8858de) Thanks [@matthewlilley](https://github.com/matthewlilley)! - remove package.json import which breaks dual pkg'

## 5.0.15

### Patch Changes

- [`3e87c47`](https://github.com/sushi-labs/sushi/commit/3e87c47a14be95b2900da42196c9c93c550449c1) Thanks [@matthewlilley](https://github.com/matthewlilley)! - explose red snwapper

## 5.0.14

### Patch Changes

- [#102](https://github.com/sushi-labs/sushi/pull/102) [`89dccea`](https://github.com/sushi-labs/sushi/commit/89dccea93a0e63137898c82585edf0a6c901f7dc) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add RP6 and RedSnwapper addresses

## 5.0.13

### Patch Changes

- [#109](https://github.com/sushi-labs/sushi/pull/109) [`f0f74de`](https://github.com/sushi-labs/sushi/commit/f0f74de65b47f0bdf1a44effa5d61dd4e5bcde68) Thanks [@LufyCZ](https://github.com/LufyCZ)! - GetSwap: Default tx.value to 0n

## 5.0.12

### Patch Changes

- [#107](https://github.com/sushi-labs/sushi/pull/107) [`136f2e1`](https://github.com/sushi-labs/sushi/commit/136f2e1ca253d9921d6610606688c132f8811ace) Thanks [@LufyCZ](https://github.com/LufyCZ)! - SwapResponse default generic, make value in tx optional

## 5.0.11

### Patch Changes

- [#105](https://github.com/sushi-labs/sushi/pull/105) [`d0f4cc9`](https://github.com/sushi-labs/sushi/commit/d0f4cc9cc4f6e46903c4e811866a82fb8e765a05) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix getSwap types

## 5.0.10

### Patch Changes

- [#103](https://github.com/sushi-labs/sushi/pull/103) [`553ac34`](https://github.com/sushi-labs/sushi/commit/553ac340ea74ac09a4b109cc4887dd35486bdef1) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Improved the getSwap function

## 5.0.9

### Patch Changes

- [#100](https://github.com/sushi-labs/sushi/pull/100) [`ac5a9ad`](https://github.com/sushi-labs/sushi/commit/ac5a9adb3292756da6ea26ef0709d3d9d01dc408) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Loosen Typescript PeerDep

## 5.0.8

### Patch Changes

- [#97](https://github.com/sushi-labs/sushi/pull/97) [`3747a26`](https://github.com/sushi-labs/sushi/commit/3747a26437eec74b036b25196db503666ab88052) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - fix v2 klast invariant

## 5.0.7

### Patch Changes

- [#95](https://github.com/sushi-labs/sushi/pull/95) [`2d0b7b1`](https://github.com/sushi-labs/sushi/commit/2d0b7b1ebaab3019df920a0b21a1143ccce29c96) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update metis and skale subgraph urls

## 5.0.6

### Patch Changes

- [#93](https://github.com/sushi-labs/sushi/pull/93) [`3a5623f`](https://github.com/sushi-labs/sushi/commit/3a5623f65c7660bc184c828f8b2730e1aaa5a1d7) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update RSK and Filecoin V3 Subgraph URL

## 5.0.5

### Patch Changes

- [#91](https://github.com/sushi-labs/sushi/pull/91) [`b760b77`](https://github.com/sushi-labs/sushi/commit/b760b77acd2baebcb5cd50c7cc17ec131afd0de8) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Fix subgraph url function

## 5.0.4

### Patch Changes

- [#89](https://github.com/sushi-labs/sushi/pull/89) [`b80abca`](https://github.com/sushi-labs/sushi/commit/b80abca230536882e99d65cfbc74603b7ad79ce3) Thanks [@LufyCZ](https://github.com/LufyCZ)! - API URL Export

## 5.0.3

### Patch Changes

- [#87](https://github.com/sushi-labs/sushi/pull/87) [`062ee26`](https://github.com/sushi-labs/sushi/commit/062ee26774d6e9e587225d4cb1aca83e6fd0e1b9) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Fix Chain Export

## 5.0.2

### Patch Changes

- [#85](https://github.com/sushi-labs/sushi/pull/85) [`1fbfa93`](https://github.com/sushi-labs/sushi/commit/1fbfa93dfecb5cb57b90ac8691fefd1f519c0673) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add isChainId

## 5.0.1

### Patch Changes

- [#82](https://github.com/sushi-labs/sushi/pull/82) [`8d39a1a`](https://github.com/sushi-labs/sushi/commit/8d39a1a2b9b6574ed51cd054018627e8b4ecd69e) Thanks [@LufyCZ](https://github.com/LufyCZ)! - GetSubgraphUrl Type Fix

## 5.0.0

### Major Changes

- [#78](https://github.com/sushi-labs/sushi/pull/78) [`e20e483`](https://github.com/sushi-labs/sushi/commit/e20e483a2a09d1e68aceeef1b1d6d3f2f6edf082) Thanks [@LufyCZ](https://github.com/LufyCZ)! - ChainId -> EvmChainId

- [#78](https://github.com/sushi-labs/sushi/pull/78) [`e20e483`](https://github.com/sushi-labs/sushi/commit/e20e483a2a09d1e68aceeef1b1d6d3f2f6edf082) Thanks [@LufyCZ](https://github.com/LufyCZ)! - ChainId->EvmChainId, Subgraph url getters

## 4.2.3

### Patch Changes

- [#79](https://github.com/sushi-labs/sushi/pull/79) [`57c1bc7`](https://github.com/sushi-labs/sushi/commit/57c1bc7a567ecc0efc8aeeb590914266c434216f) Thanks [@Okavango](https://github.com/Okavango)! - Intermediate Token set update

## 4.2.2

### Patch Changes

- [#74](https://github.com/sushi-labs/sushi/pull/74) [`c7d7233`](https://github.com/sushi-labs/sushi/commit/c7d7233fdf058a122ce66c9a46c42f4b455fd7d8) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add TokenChomper on Hemi

## 4.2.1

### Patch Changes

- [#72](https://github.com/sushi-labs/sushi/pull/72) [`26dc728`](https://github.com/sushi-labs/sushi/commit/26dc728247dbed7b56fc9354157cd201b1dad9dd) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update hemi block explorer

## 4.2.0

### Minor Changes

- [#71](https://github.com/sushi-labs/sushi/pull/71) [`8af0e87`](https://github.com/sushi-labs/sushi/commit/8af0e87a135380b3b7a90e69e6192ae546c09487) Thanks [@Okavango](https://github.com/Okavango)! - ethereum BASES_TO_CHECK_TRADES_AGAINST +STETH, +WSTETH

### Patch Changes

- [#64](https://github.com/sushi-labs/sushi/pull/64) [`62b95f2`](https://github.com/sushi-labs/sushi/commit/62b95f24c734451c7d79e956148c1204de62c493) Thanks [@danielr18](https://github.com/danielr18)! - Support collecting fees from multiple pools

- [#71](https://github.com/sushi-labs/sushi/pull/71) [`ff2318b`](https://github.com/sushi-labs/sushi/commit/ff2318b73aad6a5f50dcb15166825bcac560c9ac) Thanks [@Okavango](https://github.com/Okavango)! - BASES_TO_CHECK_TRADES_AGAINST for ETHEREUM: +STETH, +WSTETH

## 4.1.28

### Patch Changes

- [#69](https://github.com/sushi-labs/sushi/pull/69) [`d2f5485`](https://github.com/sushi-labs/sushi/commit/d2f548596017b62daa751e21c8ab5825fcb45872) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add hemi subgraphs

## 4.1.27

### Patch Changes

- [`c76f543`](https://github.com/sushi-labs/sushi/commit/c76f5436d547907c157c6ec1a90de34fea856593) Thanks [@matthewlilley](https://github.com/matthewlilley)! - allow passing max price impact param of getSwap

## 4.1.26

### Patch Changes

- [`a4be162`](https://github.com/sushi-labs/sushi/commit/a4be1629c7f87996cee424643fe6fe28cdb96863) Thanks [@matthewlilley](https://github.com/matthewlilley)! - swap response

## 4.1.25

### Patch Changes

- [#61](https://github.com/sushi-labs/sushi/pull/61) [`165c25d`](https://github.com/sushi-labs/sushi/commit/165c25d792adf2063f70d317a145f068ad3def20) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - hemi network config

## 4.1.24

### Patch Changes

- [#60](https://github.com/sushi-labs/sushi/pull/60) [`2df4b32`](https://github.com/sushi-labs/sushi/commit/2df4b32baf9156dec1515ec771428ca248b6cc63) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - remove duplicate haqq entry from SUSHISWAP_V2_SUPPORTED_CHAIN_IDS

## 4.1.23

### Patch Changes

- [#58](https://github.com/sushi-labs/sushi/pull/58) [`e947fdc`](https://github.com/sushi-labs/sushi/commit/e947fdc9744f7f84820acd822e299d7d65b5523c) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update WETH on sonic

## 4.1.22

### Patch Changes

- [#56](https://github.com/sushi-labs/sushi/pull/56) [`f090bac`](https://github.com/sushi-labs/sushi/commit/f090bac0139f40a38d6bbd7ba22562ef5e010a59) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Remove Sonic from AggregatorOnlyChainId

## 4.1.21

### Patch Changes

- [#54](https://github.com/sushi-labs/sushi/pull/54) [`f42ff1a`](https://github.com/sushi-labs/sushi/commit/f42ff1a44d5956e2b2abdf8491d53183dfae4f1e) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - use DRPC for sonic and apechain

## 4.1.20

### Patch Changes

- [#52](https://github.com/sushi-labs/sushi/pull/52) [`752c18a`](https://github.com/sushi-labs/sushi/commit/752c18a8bddce1baef0055524f165602c45de20a) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add sonic USDC

## 4.1.19

### Patch Changes

- [#50](https://github.com/sushi-labs/sushi/pull/50) [`88109b3`](https://github.com/sushi-labs/sushi/commit/88109b36709f8def1704048eb73d5aa71529db3e) Thanks [@matthewlilley](https://github.com/matthewlilley)! - doc

## 4.1.18

### Patch Changes

- [#46](https://github.com/sushi-labs/sushi/pull/46) [`0a79f83`](https://github.com/sushi-labs/sushi/commit/0a79f834a4f30a1f5d65cb7adac8eac1e81d5f36) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update sonic config

## 4.1.17

### Patch Changes

- [#47](https://github.com/sushi-labs/sushi/pull/47) [`d53422f`](https://github.com/sushi-labs/sushi/commit/d53422fd3049c94d4c69fee3696f6d9edb71d63d) Thanks [@matthewlilley](https://github.com/matthewlilley)! - remove usdc on sonic

## 4.1.16

### Patch Changes

- [#43](https://github.com/sushi-labs/sushi/pull/43) [`90ed3b1`](https://github.com/sushi-labs/sushi/commit/90ed3b1dfd8a8ac4b0f231a6b895132ac757bc9c) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add sonic network config

## 4.1.15

### Patch Changes

- [`fb8043d`](https://github.com/sushi-labs/sushi/commit/fb8043d8c8394534939fdbc96aae6089f1caf0ae) Thanks [@matthewlilley](https://github.com/matthewlilley)! - add bases for ethereum

- [#40](https://github.com/sushi-labs/sushi/pull/40) [`803f190`](https://github.com/sushi-labs/sushi/commit/803f19060ce5067547885a8f227833836cd94004) Thanks [@Okavango](https://github.com/Okavango)! - add bases for ethereum

## 4.1.12

### Patch Changes

- [#37](https://github.com/sushi-labs/sushi/pull/37) [`c0a310e`](https://github.com/sushi-labs/sushi/commit/c0a310e46c6c3a1759cd8c292c6e84c131e1a7e6) Thanks [@OlaStenberg](https://github.com/OlaStenberg)! - Update RPC urls

## 4.1.11

### Patch Changes

- [#34](https://github.com/sushi-labs/sushi/pull/34) [`958addf`](https://github.com/sushi-labs/sushi/commit/958addff77e83b174acddbea8eec09cfef7e7861) Thanks [@matthewlilley](https://github.com/matthewlilley)! - add cbbtc to bases

## 4.1.10

### Patch Changes

- [#32](https://github.com/sushi-labs/sushi/pull/32) [`0a17bb2`](https://github.com/sushi-labs/sushi/commit/0a17bb27237b374d6def17def46597ec981dd2f7) Thanks [@matthewlilley](https://github.com/matthewlilley)! - apeeth

## 4.1.9

### Patch Changes

- [#28](https://github.com/sushi-labs/sushi/pull/28) [`c10a5a0`](https://github.com/sushi-labs/sushi/commit/c10a5a09ec333da2722f120ec5026e9f6c8b10d5) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add token chomper & multisig addresses for ape

## 4.1.8

### Patch Changes

- [#29](https://github.com/sushi-labs/sushi/pull/29) [`834419b`](https://github.com/sushi-labs/sushi/commit/834419bc01ecfafcd42ffdefc80e0bb8a45dfdaf) Thanks [@matthewlilley](https://github.com/matthewlilley)! - add virtual protocol

## 4.1.7

### Patch Changes

- [#26](https://github.com/sushi-labs/sushi/pull/26) [`15453ab`](https://github.com/sushi-labs/sushi/commit/15453ab7389a09a8502f1f11ab3a3fe71ae409ba) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add ape to AGGREGATOR_ONLY_CHAIN_IDS

## 4.1.6

### Patch Changes

- [#24](https://github.com/sushi-labs/sushi/pull/24) [`c266643`](https://github.com/sushi-labs/sushi/commit/c26664306c9fb15c4ea5d691f2216ddce0118193) Thanks [@matthewlilley](https://github.com/matthewlilley)! - ape rp5 config

## 4.1.5

### Patch Changes

- [#22](https://github.com/sushi-labs/sushi/pull/22) [`b33f879`](https://github.com/sushi-labs/sushi/commit/b33f87974bcbd1f3ca856230cd232f3db062a049) Thanks [@matthewlilley](https://github.com/matthewlilley)! - apechain extractor enabled chain id

## 4.1.4

### Patch Changes

- [#20](https://github.com/sushi-labs/sushi/pull/20) [`2f305e7`](https://github.com/sushi-labs/sushi/commit/2f305e7fb1f7eaa30f2639768b43c3742dc77d3d) Thanks [@matthewlilley](https://github.com/matthewlilley)! - apechain

## 4.1.3

### Patch Changes

- [#15](https://github.com/sushi-labs/sushi/pull/15) [`627acc2`](https://github.com/sushi-labs/sushi/commit/627acc256f1fde187b2198f64a2c0ef5137392e0) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - zklink config

## 4.1.2

### Patch Changes

- [#13](https://github.com/sushi-labs/sushi/pull/13) [`c580b93`](https://github.com/sushi-labs/sushi/commit/c580b931a95a18464cfc7178e76494f2142b542f) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - mode config

## 4.1.1

### Patch Changes

- [#10](https://github.com/sushi-labs/sushi/pull/10) [`c367a5b`](https://github.com/sushi-labs/sushi/commit/c367a5b86a624da1f19b1451bf1a251a5bf87495) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add multicall3 to zkLinkNova

## 4.1.0

### Minor Changes

- [#8](https://github.com/sushi-labs/sushi/pull/8) [`9de3360`](https://github.com/sushi-labs/sushi/commit/9de336002a683d0b20486039e6a5a4e125383d5c) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - add config for manta, mode, taiko, & zklink

## 4.0.6

### Patch Changes

- [#4](https://github.com/sushi-labs/sushi/pull/4) [`ad1f7c6`](https://github.com/sushi-labs/sushi/commit/ad1f7c6c1151d08e31bc44dfa25c9fb717dffe91) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - checksum scroll v3 factory address

## 4.0.5

### Patch Changes

- [#5](https://github.com/sushi-labs/sushi/pull/5) [`e5a531a`](https://github.com/sushi-labs/sushi/commit/e5a531ad6452d89bf04f81d0e33da2df89c55863) Thanks [@LufyCZ](https://github.com/LufyCZ)! - update SUSHI_DATA_API endpoint, add lowercase map

## 4.0.3

### Patch Changes

- [#1](https://github.com/sushi-labs/sushi/pull/1) [`d57f7c4`](https://github.com/sushi-labs/sushi/commit/d57f7c4b390c6c8357602adf71c313b3d393ce3c) Thanks [@matthewlilley](https://github.com/matthewlilley)! - update bases to check trades against and stables for zksync

## 4.0.2

### Patch Changes

- [#1696](https://github.com/sushiswap/sushiswap/pull/1696) [`cb62bcaa1`](https://github.com/sushiswap/sushiswap/commit/cb62bcaa197af2be9dd7c05f600bd69e1f52ff1f) Thanks [@matthewlilley](https://github.com/matthewlilley)! - esmoduleinterop cjs build

## 4.0.1

### Patch Changes

- [#1694](https://github.com/sushiswap/sushiswap/pull/1694) [`19273ff18`](https://github.com/sushiswap/sushiswap/commit/19273ff186612861f5bd7aa1362c46893747cc43) Thanks [@matthewlilley](https://github.com/matthewlilley)! - fix compute v3 pool address

## 4.0.0

### Major Changes

- [#1692](https://github.com/sushiswap/sushiswap/pull/1692) [`0887bf428`](https://github.com/sushiswap/sushiswap/commit/0887bf428445f178b6365c027a824fc068ae4a63) Thanks [@matthewlilley](https://github.com/matthewlilley)! - v4

## 3.2.4

### Patch Changes

- [`91fbf2861`](https://github.com/sushiswap/sushiswap/commit/91fbf2861dbebb5ca6e580124d5208a444846c4d) Thanks [@matthewlilley](https://github.com/matthewlilley)! - config

## 3.2.3

### Patch Changes

- [#1688](https://github.com/sushiswap/sushiswap/pull/1688) [`3d9164f0d`](https://github.com/sushiswap/sushiswap/commit/3d9164f0d5fc6f832b3e2625857b64a35fb352e5) Thanks [@matthewlilley](https://github.com/matthewlilley)! - expose address module

## 3.2.2

### Patch Changes

- [#1680](https://github.com/sushiswap/sushiswap/pull/1680) [`78dedbd95`](https://github.com/sushiswap/sushiswap/commit/78dedbd9519c3e0ce0add983e3212b37b6f50497) Thanks [@matthewlilley](https://github.com/matthewlilley)! - add base tokens for curtis

## 3.2.1

### Patch Changes

- [#1676](https://github.com/sushiswap/sushiswap/pull/1676) [`abf14549f`](https://github.com/sushiswap/sushiswap/commit/abf14549f70e1d850c5e9171706604c1f5f28358) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Add Curtis

## 3.2.0

### Minor Changes

- [#1655](https://github.com/sushiswap/sushiswap/pull/1655) [`4c05462d2`](https://github.com/sushiswap/sushiswap/commit/4c05462d23eaf8ad06b80c73d6f5f428ce22ebfa) Thanks [@0xMasayoshi](https://github.com/0xMasayoshi)! - update RouteProcessor5 config to include zkSync and Mantle.

## 3.1.2

### Patch Changes

- [#1623](https://github.com/sushiswap/sushiswap/pull/1623) [`aa43a534c`](https://github.com/sushiswap/sushiswap/commit/aa43a534c4baa9b92db1630f5af80a8e18e54558) Thanks [@LufyCZ](https://github.com/LufyCZ)! - Additional Feature Configs

## 3.1.0

### Minor Changes

- [#1598](https://github.com/sushiswap/sushiswap/pull/1598) [`63d4ebe64`](https://github.com/sushiswap/sushiswap/commit/63d4ebe645f546a47401e34f7d2da2d95da6edcb) Thanks [@matthewlilley](https://github.com/matthewlilley)! - configuration

## 3.0.0

### Major Changes

- [#1190](https://github.com/sushiswap/sushiswap/pull/1190) [`83d813fb3`](https://github.com/sushiswap/sushiswap/commit/83d813fb338eb5488cbd47513fd525342fbcf81b) Thanks [@matthewlilley](https://github.com/matthewlilley)! - extractor v1 release
