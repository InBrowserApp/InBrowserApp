import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
export const fields = ["force", "mass", "acceleration"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const siUnits = { force: "N", mass: "kg", acceleration: "m/s²" }
export const units: Record<Field, Record<string, number | string>> = {
  force: {
    N: 1,
    kN: 1000,
    mN: 0.001,
    lbf: "4.4482216152605",
    kgf: 9.80665,
    dyn: 0.00001,
  },
  mass: { kg: 1, g: 0.001, t: 1000, lb: 0.45359237, oz: 0.028349523125 },
  acceleration: { "m/s²": 1, "cm/s²": 0.01, "ft/s²": 0.3048, "g₀": 9.80665 },
}
export const formula = {
  force: "F = m × a",
  mass: "m = F / a",
  acceleration: "a = F / m",
}
function read(raw: string, lang: string) {
  const text = raw.trim().replace(/^−/, "-")
  if (text.length > 20 || /e/i.test(text)) return null
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(text, lang, options)
  if (parsed.kind === "valid") return new D(parsed.value)
  // Don't reinterpret an ambiguous localized thousands group as a decimal.
  if (
    /^[+-]?[1-9]\d{0,2}\.\d{3}$/.test(text) &&
    parseDecimalText(text, lang).kind === "valid"
  )
    return null
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? new D(decimal.value) : null
}

function format(amount: Decimal, lang: string) {
  const rounded = amount.toSignificantDigits(10)
  return (rounded.toNumber() || 0).toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
    notation: rounded.e < -5 || rounded.e >= 12 ? "scientific" : "standard",
  })
}

export function calculate(
  target: Field,
  values: Values,
  selected: Values,
  lang: string
) {
  const invalid: Field[] = []
  const known: Partial<Record<Field, Decimal>> = {}
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of fields) {
    if (k === target || !values[k].trim()) continue
    const value = read(values[k], lang)
    if (!value || (k === "mass" && value.lte(0))) invalid.push(k)
    else known[k] = value.mul(factor(k))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (Object.keys(known).length !== 2) return { invalid }
  const { force, mass, acceleration } = known
  if (target === "mass" && force!.mul(acceleration!).lte(0)) {
    const error =
      force!.isZero() && acceleration!.isZero() ? "zero" : "inconsistent"
    invalid.push("force", "acceleration")
    return { invalid, error } as const
  }
  const value =
    target === "force"
      ? mass!.mul(acceleration!)
      : target === "mass"
        ? force!.div(acceleration!)
        : force!.div(mass!)
  known[target] = value
  const si = fields.map((k) => format(known[k]!, lang) + " " + siUnits[k])
  return { invalid, result: format(value.div(factor(target)), lang), si }
}
