---
"sushi": patch
---

Return the XLM Stellar Asset Contract from `getNativeAddress` for Stellar instead of the placeholder. XLM remains a `StellarToken` with its existing address-based ID. Callers that opt in to `translateNative` now get `-4:NATIVE` for the SAC.
