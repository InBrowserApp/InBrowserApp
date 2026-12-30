import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
import { normalizePower } from "@workspace/localized-number/power"

const D = Decimal.clone({ precision: 120 })
const G = new D("6.67430e-11")
const mass = { kg: 1, g: 0.001, t: 1000 }
export const fields = ["first", "second", "distance"] as const
export type Field = (typeof fields)[number]
export const units: Record<Field, Record<string, number>> = {
  first: mass,
  second: mass,
  distance: { m: 1, cm: 0.01, km: 1000 },
}
export const defaults = { first: "kg", second: "kg", distance: "m" }
export const blank = { first: "", second: "", distance: "" }

export function calculate(
  input: typeof blank,
  selected: typeof defaults,
  lang: string,
  editing?: Field
) {
  const errors: Partial<Record<Field, "limit" | "invalid">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    if (raw.length > 48) {
      errors[key] = "limit"
      return
    }
    const text =
      normalizePower(
        raw.replace(/[０-９Ｅｅ＋－．，]/g, (c) => c.normalize("NFKC"))
      ) ?? ""
    if (key === editing && /^(?:[+-][.,٫]?|[.,٫])$/.test(text)) return
    const partial = key === editing && /[eE][+-]?$/.test(text)
    const parsed = parseDecimalText(partial ? text + "0" : text, lang, {
      allowGrouping: false,
      allowOutOfRange: true,
    })
    if (parsed.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    if (partial) return
    const exponent = parsed.value.split(/[Ee]/)[1]
    if (exponent && Math.abs(Number(exponent)) > 100) {
      errors[key] = "limit"
      return
    }
    const value = new D(parsed.value)
    if (value.gt(0)) return value.times(units[key][selected[key]]!)
    if (key !== editing || !value.isZero()) errors[key] = "invalid"
    return undefined
  }
  const first = read("first"),
    second = read("second"),
    distance = read("distance")
  if (!first || !second || !distance) return { errors }
  const r2 = distance.times(distance)
  return {
    errors,
    result: {
      force: G.times(first).times(second).div(r2),
      a1: G.times(second).div(r2),
      a2: G.times(first).div(r2),
    },
  }
}
