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
    return { key, grams }
  })
  if (
    !count ||
    Object.values(invalid).some(Boolean) ||
    amounts.every(({ grams }) => !grams)
  )
    return { invalid }
  const zero = count.times(0)
  const decimal = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  const entries = amounts.map(({ key, grams }) => {
    const value = grams?.abs() ?? zero
    return {
      key,
      grams: value.toFixed().replace(".", decimal),
      amount: value.times(factors[key]),
    }
  })
  const total = entries.reduce((sum, { amount }) => sum.plus(amount), zero)
  function kcal(n: number) {
    const format =
      n > 0 && n < 0.1
        ? { maximumSignificantDigits: 2 }
        : { maximumFractionDigits: 1 }
    return n.toLocaleString(lang, format) + " kcal"
  }
  const rows = entries.map(({ key, grams, amount }) => {
    const share = total.isZero() ? null : amount.div(total).toNumber()
    return {
      key,
      grams,
      energy: kcal(amount.toNumber()),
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
      servings: count.toFixed(),
      portion: kcal(total.div(count).toNumber()),
      rows,
    },
  }
}
