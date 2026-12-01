import { Decimal } from "decimal.js"

const Amount = Decimal.clone({ precision: 1000 })
const hundred = new Amount(100)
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
      return value.lt(hundred)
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
      ? cost.times(hundred).div(hundred.minus(value))
      : mode === "targetMarkup"
        ? cost.times(hundred.plus(value)).div(hundred)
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
