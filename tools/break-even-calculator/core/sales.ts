import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Keep enough digits for products and whole-unit ceilings with 20-character inputs.
const Amount = Decimal.clone({ precision: 100 })
export const fields = ["price", "cost", "fixed", "planned"] as const
export type Field = (typeof fields)[number]

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "quantity">> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return null
    const parsed =
      text.length <= 20 && !/[eE]/.test(text)
        ? parseDecimalText(text, lang)
        : null
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return null
    }
    const value = new Amount(parsed.value)
    if (value.lt(0) || (key === "planned" && !value.isInteger())) {
      errors[key] = key === "planned" ? "quantity" : "invalid"
      return null
    }
    return value
  }
  const fixed = read("fixed")
  const price = read("price")
  const cost = read("cost")
  const planned = read("planned")
  if (!fixed || !price || !cost) return { errors, result: null }

  const contribution = price.minus(cost)
  const minimum = contribution.gt(0)
    ? fixed.div(contribution).ceil()
    : fixed.isZero()
      ? new Amount(0)
      : null
  const revenue = minimum?.times(price)
  const profit = planned?.times(contribution).minus(fixed)
  let note: "impossible" | "flat" | "loss" | undefined
  if (!minimum) note = "impossible"
  else if (contribution.isZero()) note = "flat"
  else if (contribution.lt(0)) note = "loss"
  return { errors, result: { minimum, revenue, contribution, profit, note } }
}
