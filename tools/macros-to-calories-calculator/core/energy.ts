import { readMeasurement } from "@workspace/body-measurements"

export const nutrients = ["carbs", "protein", "fat"] as const
export type Inputs = Record<(typeof nutrients)[number] | "servings", string>
// General energy factors, 21 CFR 101.9(c)(1)(i)(B).
const factors = { carbs: 4, protein: 4, fat: 9 }

export function calculate(input: Inputs, lang: string) {
  function read(text: string) {
    return readMeasurement(
      text.replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
      lang
    )
  }
  const count = read(input.servings)
  const invalid: Partial<Record<keyof Inputs, boolean>> = {}
  invalid.servings = count !== null && (!count.isInteger() || count.lt(1))
  const amounts = nutrients.map((key) => {
    const grams = read(input[key])
    invalid[key] = grams !== null && !grams.gte(0)
    return grams?.times(factors[key])
  })
  if (!count || Object.values(invalid).some(Boolean) || !amounts.some(Boolean))
    return { invalid }
  let total = count.times(0)
  for (const amount of amounts) total = total.plus(amount ?? 0)
  function kcal(n: number) {
    const format =
      n > 0 && n < 0.1
        ? { maximumSignificantDigits: 2 }
        : { maximumFractionDigits: 1 }
    return n.toLocaleString(lang, format) + " kcal"
  }
  const rows = nutrients.map((key, i) => {
    const amount = amounts[i]
    const share = total.isZero() ? null : (amount?.div(total).toNumber() ?? 0)
    return {
      key,
      energy: kcal(amount?.toNumber() ?? 0),
      share,
      percent:
        share === null
          ? "—"
          : share.toLocaleString(lang, {
              style: "percent",
              maximumFractionDigits: 1,
            }),
    }
  })
  return {
    invalid,
    result: {
      total: kcal(total.toNumber()),
      portion: kcal(total.div(count).toNumber()),
      rows,
    },
  }
}
