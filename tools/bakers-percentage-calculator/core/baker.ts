import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const example = { flour: "500", water: "350", salt: "10", target: "" }
export type Ingredient = { id: number; name: string; weight: string }

export function calculate(
  input: typeof example,
  extras: Ingredient[],
  lang: string
) {
  const weight = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "gram",
    maximumFractionDigits: 2,
  })
  const group = weight
    .formatToParts(10000)
    .find((part) => part.type === "group")?.value
  function grams(text: string, positive = false) {
    const raw =
      group && !group.trim()
        ? text.trim().replace(/[ \u00a0\u202f]/g, group)
        : text.trim()
    if (!raw) return undefined
    const parsed =
      raw.length <= 15 && !/[eE]/.test(raw) ? parseDecimalText(raw, lang) : null
    if (parsed?.kind !== "valid") return null
    const value = new Decimal(parsed.value)
    if (value.lt(0) || (positive && value.isZero())) return null
    return value.abs()
  }
  const flour = grams(input.flour, true)
  const water = grams(input.water)
  const salt = grams(input.salt)
  const target = grams(input.target, true)
  const others = extras.map((item) => grams(item.weight))
  const errors = {
    flour: flour === null,
    water: water === null,
    salt: salt === null,
    target: target === null,
    extras: others.map(
      (value, i) =>
        value === null || (value === undefined && !!extras[i]!.name.trim())
    ),
  }
  const invalid =
    errors.flour ||
    errors.water ||
    errors.salt ||
    errors.target ||
    errors.extras.includes(true)
  if (!flour || !water || invalid) return { errors, invalid, result: null }
  const ingredients = [flour, water, salt, ...others]
  const total = ingredients.reduce<Decimal>(
    (sum, n) => (n ? sum.plus(n) : sum),
    new Decimal(0)
  )
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function show(n: Decimal, format: Intl.NumberFormat) {
    const rounded = n.toDecimalPlaces(format === percent ? 4 : 2)
    return !n.isZero() && rounded.isZero()
      ? "<" + format.format(format === percent ? 0.0001 : 0.01)
      : format.format(rounded.toNumber())
  }
  const rows = ingredients.map((n) =>
    n
      ? {
          ratio: show(n.div(flour), percent),
          weight: show(target ? n.mul(target).div(total) : n, weight),
        }
      : null
  )
  return {
    errors,
    invalid,
    result: {
      rows,
      total: show(total, weight),
      hydration: rows[1]!.ratio,
      scaled: target ? show(target, weight) : undefined,
    },
  }
}
