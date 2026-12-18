import type { Decimal } from "decimal.js"
import { measure, type Measurements } from "@workspace/body-measurements"
export const categories = ["under", "healthy", "over", "obesity"] as const

function categoryFor(bmi: Decimal) {
  return bmi.lt("18.5")
    ? "under"
    : bmi.lt(25)
      ? "healthy"
      : bmi.lt(30)
        ? "over"
        : "obesity"
}

export function calculate(input: Measurements, lang: string) {
  const data = measure(input, lang, { height: [50, 300], weight: [10, 700] })
  function result():
    | { category: (typeof categories)[number]; value: string }
    | undefined {
    if (!data.metric) return
    const { cm, kg } = data.metric
    const bmi = kg.times(10000).div(cm.times(cm))
    const category = categoryFor(bmi)
    const rounded = bmi.toDecimalPlaces(2)
    // Never show the next category's lower bound as an exact result.
    const below = categoryFor(rounded) !== category
    return {
      category,
      value:
        (below ? "< " : "") +
        rounded.toNumber().toLocaleString(lang, {
          maximumFractionDigits: 2,
          useGrouping: false,
        }),
    }
  }
  return { ...data, result: result() } as const
}
