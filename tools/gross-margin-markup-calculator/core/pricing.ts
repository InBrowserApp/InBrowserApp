import { Decimal } from "decimal.js"

const Amount = Decimal.clone({ precision: 1000 })
export const pricingModes = [
  "sellingPrice",
  "targetMargin",
  "targetMarkup",
] as const
export type PricingMode = (typeof pricingModes)[number]

export function decimal(value: string) {
  return new Amount(value)
}

export function isValidPricingValue(value: Decimal, mode: PricingMode) {
  switch (mode) {
    case "sellingPrice":
      return value.gte(0)
    case "targetMargin":
      return value.lt(100)
    case "targetMarkup":
      return value.gte(-100)
  }
}

export function calculatePricing(
  cost: Decimal,
  mode: PricingMode,
  value: Decimal
) {
  const unroundedPrice =
    mode === "targetMargin"
      ? cost.times(100).div(new Amount(100).minus(value))
      : mode === "targetMarkup"
        ? cost.times(new Amount(100).plus(value)).div(100)
        : value
  const price =
    mode === "sellingPrice"
      ? unroundedPrice
      : unroundedPrice.toDecimalPlaces(2, Decimal.ROUND_CEIL)
  const profit = price.minus(cost)

  return {
    price,
    profit,
    margin: price.isZero() ? null : profit.div(price),
    markup: cost.isZero() ? null : profit.div(cost),
  }
}
