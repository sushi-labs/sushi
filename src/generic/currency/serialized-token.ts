import * as z from 'zod'
import type { CurrencyMetadata } from './currency.js'

/** Like `createSerializedTokenSchema`, but normalizes the address when parsing. */
export function createNormalizedTokenSchema<
  TChainId extends number,
  TAddress extends string,
  TMetadata extends {} = CurrencyMetadata,
  TExtra extends z.ZodRawShape = Record<never, never>,
  TNormalizedAddress extends TAddress = TAddress,
>({
  isChainId,
  isAddress,
  normalizeAddress,
  metadata,
  extra = {} as TExtra,
}: {
  isChainId: (chainId: number) => chainId is TChainId
  isAddress: (address: string) => address is TAddress
  normalizeAddress: (address: TAddress) => TNormalizedAddress
  metadata?: z.ZodType<TMetadata> | undefined
  extra?: TExtra
}) {
  return z.object({
    chainId: z
      .number()
      .int()
      .refine(isChainId)
      .transform((value) => value as TChainId),
    address: z
      .string()
      .refine(isAddress)
      .transform((value) => normalizeAddress(value as TAddress)),
    symbol: z.string(),
    name: z.string(),
    decimals: z.number().int().nonnegative(),
    type: z.literal('token'),
    metadata: (metadata ??
      z
        .record(z.string(), z.unknown())
        .optional()
        .default({})) as z.ZodType<TMetadata>,
    ...extra,
  })
}

export function createSerializedTokenSchema<
  TChainId extends number,
  TAddress extends string,
  TMetadata extends {} = CurrencyMetadata,
  TExtra extends z.ZodRawShape = Record<never, never>,
>(params: {
  isChainId: (chainId: number) => chainId is TChainId
  isAddress: (address: string) => address is TAddress
  metadata?: z.ZodType<TMetadata> | undefined
  extra?: TExtra
}) {
  return createNormalizedTokenSchema({
    ...params,
    normalizeAddress: (address: TAddress) => address,
  })
}
