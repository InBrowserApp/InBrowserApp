import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Retain small velocity changes when adding a × t across the allowed exponents.
const D = Decimal.clone({ precision: 280 })
export const fields = ["acceleration", "initial", "final", "time"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const defaults = {
  initial: "km/h",
  final: "km/h",
  time: "s",
  acceleration: "m/s²",
}
export const formula = {
  acceleration: "a = (v − u) / t",
  initial: "u = v − a × t",
  final: "v = u + a × t",
  time: "t = (v − u) / a",
}
// Use metres per hour and seconds so equivalent velocities subtract exactly.
const velocity = {
  "m/s": 3600,
  "km/h": 1000,
  mph: 1609.344,
  "ft/s": 1097.28,
  kn: 1852,
}
export const units: Record<Field, Record<string, number>> = {
  initial: velocity,
  final: velocity,
  time: { s: 1, min: 60, h: 3600, ms: 0.001 },
  acceleration: {
    "m/s²": 3600,
    "ft/s²": 1097.28,
    "g₀": 35303.94,
    "km/h/s": 1000,
    "mph/s": 1609.344,
  },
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
  const value = new D(parsed.value)
  // Leave room for displacement (velocity × time) when converting to Intl numbers.
  return Math.abs(value.e) <= 80 ? value : null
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
  for (const key of fields) {
    if (key === target || !input[key].trim()) continue
    const value = read(input[key], lang)
    if (!value) invalid.push(key)
    else values[key] = value.mul(factor(key))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (values.time?.lte(0)) {
    invalid.push("time")
    return { invalid, error: "positive" } as const
  }
  if (Object.keys(values).length < 3) return { invalid }
  switch (target) {
    case "acceleration":
      values.acceleration = values
        .final!.minus(values.initial!)
        .div(values.time!)
      break
    case "initial":
      values.initial = values.final!.minus(
        values.acceleration!.mul(values.time!)
      )
      break
    case "final":
      values.final = values.initial!.plus(
        values.acceleration!.mul(values.time!)
      )
      break
    case "time": {
      const change = values.final!.minus(values.initial!)
      const a = values.acceleration!
      if (change.mul(a).lte(0)) {
        invalid.push("initial", "final", "acceleration")
        const error = change.isZero() && a.isZero() ? "zero" : "inconsistent"
        return { invalid, error } as const
      }
      values.time = change.div(a)
    }
  }
  const { initial, final, time } = values
  const change = final!.minus(initial!).div(3600)
  const displacement = initial!.plus(final!).mul(time!).div(7200)
  return {
    invalid,
    result: format(values[target]!.div(factor(target)), lang),
    change: format(change, lang) + " m/s",
    displacement: format(displacement, lang) + " m",
  }
}
