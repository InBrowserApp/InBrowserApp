import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const targets = ["out", "top", "bottom"] as const
export type Target = (typeof targets)[number]
export const fields = ["vin", ...targets, "load"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>
const scale = { Ω: 1, kΩ: 1000, MΩ: 1e6 }
export const units = Object.keys(scale)
export type Scales = Record<"top" | "bottom" | "load", keyof typeof scale>
const D = Decimal.clone({ precision: 64 })

export function calculate(
  values: Values,
  scales: Scales,
  target: Target,
  lang: string
) {
  const invalid: Field[] = []
  const input: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    if (key === target) continue
    const text = values[key].trim()
    if (!text) continue
    const parsed =
      text.length > 16 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (!value || value.lte(0)) {
      invalid.push(key)
      continue
    }
    const factor = key === "vin" || key === "out" ? 1 : scale[scales[key]]
    input[key] = value.times(factor)
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  const { vin, out, load } = input
  let { top, bottom } = input
  if (!vin || (target !== "out" && !out)) return { invalid }
  if (out?.gte(vin))
    return { invalid: ["out", "vin"] as Field[], error: "range" } as const
  if (target === "bottom" && top) {
    const numerator = top.times(out!)
    const drop = vin.minus(out!)
    if (load) {
      // Compare products before division so the infinite-resistance boundary is exact.
      const margin = load.times(drop).minus(numerator)
      if (margin.lte(0))
        return { invalid: ["load", "top"] as Field[], error: "limit" } as const
      bottom = load.times(numerator).div(margin)
    } else bottom = numerator.div(drop)
  }
  if (!bottom) return { invalid }
  const lower = load ? bottom.times(load).div(bottom.plus(load)) : bottom
  if (target === "top") top = lower.times(vin.minus(out!)).div(out!)
  if (!top) return { invalid }
  const current = vin.div(top.plus(lower))
  function format(n: Decimal, unit: string) {
    return (
      n.toNumber().toLocaleString(lang, {
        maximumSignificantDigits: 6,
        useGrouping: false,
        notation: n.e < -4 || n.e >= 9 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  function resistance(n: Decimal) {
    const unit = n.gte(1e6) ? "MΩ" : n.gte(1000) ? "kΩ" : "Ω"
    return format(n.div(scale[unit]), unit)
  }
  return {
    invalid,
    result: {
      top: resistance(top),
      bottom: resistance(bottom),
      out: format(out ?? current.times(lower), "V"),
      unloaded: format(vin.times(bottom).div(top.plus(bottom)), "V"),
      current: format(current.times(1000), "mA"),
    },
  }
}
