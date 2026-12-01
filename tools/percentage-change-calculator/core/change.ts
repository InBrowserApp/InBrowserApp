import Decimal from "decimal.js"

const ChangeDecimal = Decimal.clone({ precision: 1000 })

export function calculateChange(startingText: string, endingText: string) {
  const starting = new ChangeDecimal(startingText)
  const difference = new ChangeDecimal(endingText).minus(starting)

  return {
    difference,
    ratio: starting.isZero() ? null : difference.div(starting.abs()),
    direction: difference.isZero()
      ? ("unchanged" as const)
      : difference.isPositive()
        ? ("increase" as const)
        : ("decrease" as const),
    negativeBase: starting.lt(0),
  }
}
