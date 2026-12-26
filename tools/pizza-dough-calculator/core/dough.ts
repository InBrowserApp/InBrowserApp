/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export function example(lang: string) {
  return {
    count: "4",
    ball: "250",
    original: "30",
    target: "36",
    hydration: "65",
    salt: (2.5).toLocaleString(lang),
    yeast: (0.2).toLocaleString(lang),
    oil: "0",
  }
}
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<
  Record<Field, "invalid" | "integer" | "positive" | "nonnegative">
>

const D = Decimal.clone({ precision: 100 })
export function calculate(plan: Plan, resize: boolean, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key].trim()
    if (!text) return
    const parsed =
      text.length <= 12 && !/[eE]/.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (key === "count") {
      if (!value.isInteger() || value.lte(0)) errors[key] = "integer"
    } else if (key === "salt" || key === "yeast" || key === "oil") {
      if (value.lt(0)) errors[key] = "nonnegative"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  const count = read("count"),
    ball = read("ball")
  const original = resize ? read("original") : new D(1)
  const target = resize ? read("target") : new D(1)
  const hydration = read("hydration"),
    salt = read("salt"),
    yeast = read("yeast"),
    oil = read("oil")
  if (
    !count ||
    !ball ||
    !original ||
    !target ||
    !hydration ||
    !salt ||
    !yeast ||
    !oil
  )
    return { errors }

  // Scale by pizza area. Delay division until the final weight for each row.
  const portion = ball.times(target.pow(2))
  const area = original.pow(2)
  const batch = portion.times(count)
  const denominator = area.times(
    hydration.plus(salt).plus(yeast).plus(oil).plus(100)
  )
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 12 })
  function grams(weight: Decimal) {
    if (weight.lt(0.1))
      return weight
        .toNumber()
        .toLocaleString(lang, { maximumSignificantDigits: 3 })
    return format.format(weight.toDP(2).toFixed() as `${number}`)
  }
  const ingredient = (percent: Decimal | number) =>
    grams(batch.times(percent).div(denominator))
  return {
    errors,
    result: {
      count: format.format(count.toNumber()),
      ball: grams(portion.div(area)),
      total: grams(batch.div(area)),
      flour: ingredient(100),
      water: ingredient(hydration),
      salt: ingredient(salt),
      yeast: ingredient(yeast),
      oil: ingredient(oil),
    },
  }
}
