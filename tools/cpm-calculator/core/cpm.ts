import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const targets = ["cpm", "cost", "impressions"] as const
export type Target = (typeof targets)[number]
export const operands = {
  cpm: ["cost", "impressions"],
  cost: ["impressions", "cpm"],
  impressions: ["cost", "cpm"],
} as const

const D = Decimal.clone({ precision: 80 })

export function calculate(
  target: Target,
  inputs: Record<Target, string>,
  lang: string
) {
  const errors: Partial<
    Record<Target, "amountError" | "rateError" | "countError">
  > = {}
  function read(field: Target) {
    const parsed = parseDecimalText(inputs[field], lang, {
      allowGrouping: field === "impressions",
    })
    if (parsed.kind === "empty") return
    const n = parsed.kind === "valid" ? new D(parsed.value) : null
    if (field === "impressions") {
      if (n?.isInteger() && n.gt(0)) return n
      errors[field] = "countError"
    } else if (field === "cpm" && target === "impressions") {
      if (n?.gt(0)) return n
      errors[field] = "rateError"
    } else {
      if (n?.gte(0)) return n.abs()
      errors[field] = "amountError"
    }
    return undefined
  }
  const [first, second] = operands[target]
  const a = read(first)
  const b = read(second)
  if (!a || !b) return { errors }
  const value = target === "cost" ? a.mul(b).div(1000) : a.mul(1000).div(b)
  const rounded =
    target === "impressions"
      ? value.round()
      : value.toDecimalPlaces(Math.max(4, 3 - value.e))
  return { errors, rounded, approximate: !value.eq(rounded) }
}
