---
"sushi": major
---

Add a casing parameter to `EvmAddress` and the Stellar address types. `EvmAddress<'n'>` is normalized (lowercase), `StellarAddress<'n'>`, `StellarAccountAddress<'n'>` and `StellarContractAddress<'n'>` are normalized (uppercase). The default is `'u'`, unknown casing, so the bare types keep their meaning. `AddressFor` and `ContractAddressFor` accept the same parameter.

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
