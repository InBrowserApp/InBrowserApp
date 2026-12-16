import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["radius", "diameter", "circumference", "area"] as const
export type Field = (typeof fields)[number]
const pi = Decimal.acos(-1)

export function calculate(field: Field, text: string, lang: string) {
  const raw = text.trim()
  if (raw.length > 16 || /[eE]/.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const value = new Decimal(parsed.value)
  if (value.lte(0)) return null
  const radius = {
    radius: () => value,
    diameter: () => value.div(2),
    circumference: () => value.div(pi).div(2),
    area: () => value.div(pi).sqrt(),
  }[field]()
  const diameter = radius.times(2)
  return {
    radius,
    diameter,
    circumference: diameter.times(pi),
    area: radius.times(radius).times(pi),
    [field]: value,
  }
}
