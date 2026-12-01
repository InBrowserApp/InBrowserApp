import { Decimal } from "decimal.js"

export const TaxDecimal = Decimal.clone({ precision: 1000 })
export const taxModes = ["addTax", "removeTax"] as const
export const decimalPlaces = [0, 2, 3] as const

export type TaxMode = (typeof taxModes)[number]
export type DecimalPlaces = (typeof decimalPlaces)[number]

export function convertTax(
  price: Decimal,
  percent: Decimal,
  mode: TaxMode,
  places: DecimalPlaces
) {
  const amount = price.toDecimalPlaces(places, Decimal.ROUND_HALF_UP)
  const divisor = mode === "addTax" ? 100 : percent.plus(100)
  const tax = amount
    .times(percent)
    .div(divisor)
    .toDecimalPlaces(places, Decimal.ROUND_HALF_UP)

  return mode === "addTax"
    ? { beforeTax: amount, taxAmount: tax, includingTax: amount.plus(tax) }
    : { beforeTax: amount.minus(tax), taxAmount: tax, includingTax: amount }
}
