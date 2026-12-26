import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 56 })
export const fields = ["heat", "mass", "specific", "change"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const defaults = {
  heat: "J",
  mass: "g",
  specific: "J/(kg·K)",
  change: "°C",
}
export const formula = {
  heat: "Q = m × c × ΔT",
  mass: "m = Q / (c × ΔT)",
  specific: "c = Q / (m × ΔT)",
  change: "ΔT = Q / (m × c)",
}
export const units: Record<Field, Record<string, Decimal.Value>> = {
  heat: { J: 1, kJ: 1000, MJ: 1e6, cal: 4.184, kcal: 4184, kWh: 3600000 },
  mass: { g: 0.001, kg: 1, mg: 0.000001, lb: 0.45359237 },
  specific: {
    "J/(kg·K)": 1,
    "J/(g·°C)": 1000,
    "kJ/(kg·K)": 1000,
    "cal/(g·°C)": 4184,
  },
  change: { "°C": 1, K: 1, "°F": new D(5).div(9) },
}
function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    .replaceAll("−", "-")
    .replace("×10^", "E")
  if (text.length > 20) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  return new D(parsed.value)
}
function format(value: Decimal, lang: string) {
  const rounded = value.toSignificantDigits(10)
  return (rounded.toNumber() || 0).toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
    notation: rounded.e < -5 || rounded.e >= 12 ? "scientific" : "standard",
  })
}

export function calculate(
  target: Field,
  input: Values,
  selected: Values,
  lang: string
) {
  const factor = (key: Field) => units[key][selected[key]]!
  const values: Partial<Record<Field, Decimal>> = {}
  const invalid: Field[] = []
  const outside: Field[] = []
  for (const key of fields) {
    if (key === target || !input[key].trim()) continue
    const value = read(input[key], lang)
    if (!value) invalid.push(key)
    else if (Math.abs(value.e) > 80) outside.push(key)
    else values[key] = value.mul(factor(key))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (outside.length) return { invalid: outside, error: "range" } as const
  for (const k of ["mass", "specific"] as const)
    if (values[k]?.lte(0)) invalid.push(k)
  if (invalid.length) return { invalid, error: "positive" } as const
  if (Object.keys(values).length < 3) return { invalid }
  const { heat, mass, specific, change } = values
  if (target === "mass" || target === "specific") {
    if (heat!.mul(change!).lte(0)) {
      invalid.push("heat", "change")
      return {
        invalid,
        error: heat!.isZero() && change!.isZero() ? "zero" : "inconsistent",
      } as const
    }
  }
  const capacity = mass && specific ? mass.mul(specific) : heat!.div(change!)
  const result =
    target === "heat"
      ? capacity.mul(change!)
      : target === "change"
        ? heat!.div(capacity)
        : capacity.div(mass ?? specific!)
  return {
    invalid,
    result: format(result.div(factor(target)), lang),
    capacity: format(capacity, lang) + " J/K",
  }
}
