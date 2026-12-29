import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const targets = ["frequency", "mass", "stiffness"] as const
export type Target = (typeof targets)[number]
export type Given = "frequency" | "period"
export type Field = Target | Given
export type Values = Record<Field, string | Decimal>
export type Units = Record<Field, string>
export const units: Record<Field, Record<string, Decimal.Value>> = {
  mass: { kg: 1, g: 0.001, lb: 0.45359237 },
  stiffness: {
    "N/m": 1,
    "N/mm": 1000,
    "N/cm": 100,
    "kN/m": 1000,
    "lbf/in": new Decimal(4.4482216152605).div(0.0254),
  },
  frequency: { Hz: 1, kHz: 1000 },
  period: { s: 1, ms: 0.001 },
}
export const initial = {
  mass: "kg",
  stiffness: "N/m",
  frequency: "Hz",
  period: "s",
}
export const blank = { mass: "", stiffness: "", frequency: "", period: "" }
export const example = { ...blank, mass: "2", stiffness: "200" }
const tau = Decimal.acos(-1).times(2)
export function format(value: Decimal | string, lang: string) {
  if (typeof value === "string") return value
  const rounded = value.toSignificantDigits(10)
  const scientific = rounded.e < -5 || rounded.e >= 10
  const mantissa = scientific
    ? rounded.div(new Decimal(10).pow(rounded.e))
    : rounded
  return (
    mantissa.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
    }) + (scientific ? "e" + rounded.e : "")
  )
}
function parse(
  value: Decimal | string,
  lang: string
): Decimal | "positive" | "tooLong" | undefined {
  if (typeof value !== "string") return value
  const raw = value
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  if (!raw) return
  if (raw.length > 64) return "tooLong"
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return "positive"
  const n = new Decimal(parsed.value)
  return n.gt(0) ? n : "positive"
}
export function factor(key: Field, unit: string) {
  return units[key][unit]!
}
export function calculate(
  target: Target,
  given: Given,
  input: Values,
  selected: Units,
  lang: string
) {
  const fields: Field[] =
    target === "frequency"
      ? ["mass", "stiffness"]
      : [target === "mass" ? "stiffness" : "mass", given]
  const errors: Partial<Record<Field, "positive" | "range" | "tooLong">> = {}
  const known: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const n = parse(input[key], lang)
    if (typeof n === "string") errors[key] = n
    else if (n && Math.abs(n.e) > 100) errors[key] = "range"
    else if (n) known[key] = n.times(factor(key, selected[key]))
  }
  const [first, second] = fields.map((key) => known[key])
  if (!first || !second) return { fields, errors, known }
  const angular =
    target === "frequency"
      ? second.div(first).sqrt()
      : given === "frequency"
        ? second.times(tau)
        : tau.div(second)
  const mass = target === "mass" ? first.div(angular.pow(2)) : first
  const stiffness =
    target === "stiffness"
      ? first.times(angular.pow(2))
      : target === "frequency"
        ? second
        : first
  const result = {
    mass: mass.div(factor("mass", selected.mass)),
    stiffness: stiffness.div(factor("stiffness", selected.stiffness)),
    frequency: angular.div(tau).div(factor("frequency", selected.frequency)),
    period: tau.div(angular).div(factor("period", selected.period)),
    angular,
  }
  return { fields, errors, known, result }
}
