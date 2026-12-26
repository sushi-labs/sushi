---
"sushi": patch
---

Sort the tokens in `computeSushiSwapV3PoolAddress` when they are passed as address strings. Passing them in the wrong order returned a wrong pool address. Passing the same address twice now throws, as it already did for `EvmToken`s.

Compare addresses case-sensitively in `isSvmStable`, as Solana addresses are case-sensitive.
