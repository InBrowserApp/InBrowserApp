/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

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
    const text = raw
      .replace(/[０-９Ｅｅ＋－]/g, (c) => c.normalize("NFKC"))
      .replaceAll("−", "-")
    const [base, exponent, ...rest] = text.split(/[Ee]/)
    const mantissa = readCell(base!, lang)
    if (
      key === editing &&
      (/^[+-]?[.,٫]?$/.test(text) ||
        (mantissa &&
          !rest.length &&
          exponent !== undefined &&
          /^[+-]?$/.test(exponent)))
    )
      return
    if (
      !mantissa ||
      rest.length ||
      (exponent !== undefined && !/^[+-]?\d+$/.test(exponent))
    ) {
      errors[key] = "invalid"
      return
    }
    if (exponent && Math.abs(Number(exponent)) > 100) {
      errors[key] = "limit"
      return
    }
    const value = new D(mantissa + "e" + (exponent ?? "0"))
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
