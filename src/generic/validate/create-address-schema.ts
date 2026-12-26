import * as z from 'zod'

export function createAddressSchema<
  TAddress extends string,
  TNormalized extends TAddress = TAddress,
>(
  isAddress: (value: string) => value is TAddress,
  normalize: (value: TAddress) => TNormalized,
  normalizeBeforeValidation = false,
) {
  if (normalizeBeforeValidation) {
    return z
      .string()
      .transform((value) => normalize(value as TAddress))
      .refine((value): boolean => isAddress(value), {
        message: 'Invalid address',
      })
  }
  return z
    .string()
    .refine(isAddress, { message: 'Invalid address' })
    .transform((value) => normalize(value as TAddress))
}
