import Decimal from "decimal.js"

const ChangeDecimal = Decimal.clone({ precision: 1000 })

export function calculateChange(startingText: string, endingText: string) {
  const starting = new ChangeDecimal(startingText)
  const difference = new ChangeDecimal(endingText).minus(starting)

  const direction: "unchanged" | "increase" | "decrease" = difference.isZero()
    ? "unchanged"
    : difference.isPositive()
      ? "increase"
      : "decrease"

  return {
    difference,
    ratio: starting.isZero() ? null : difference.div(starting.abs()),
    direction,
    negativeBase: starting.lt(0),
  }
}
