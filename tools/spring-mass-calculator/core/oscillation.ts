/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

// Keep all 48 input digits through unit conversion before rounding for display.
const D = Decimal.clone({ precision: 64 })
export const targets = ["motion", "rate", "mass"] as const
export type Target = (typeof targets)[number]
export type Known = "frequency" | "period"
export type Field = "rate" | "mass" | Known
export const defaults = {
  mass: "kg",
  rate: "N/m",
  frequency: "Hz",
  period: "s",
}
export const units: Record<Field, Record<string, Decimal.Value>> = {
  mass: { kg: 1, g: 0.001, lb: 0.45359237 },
  rate: {
    "N/m": 1,
    "N/mm": 1000,
    "N/cm": 100,
    "kN/m": 1000,
    "lbf/in": new D("4.4482216152605").div("0.0254"),
  },
  frequency: { Hz: 1, kHz: 1000 },
  period: { s: 1, ms: 0.001 },
}
export const blank = { mass: "", rate: "", frequency: "", period: "" }
export const example = { mass: "2", rate: "200", frequency: "1", period: "1" }
const tau = D.acos(-1).times(2)

export function calculate(
  target: Target,
  known: Known,
  input: typeof blank,
  selected: typeof defaults,
  lang: string,
  editing?: Field
) {
  const fields: [Field, Field] =
    target === "motion"
      ? ["mass", "rate"]
      : [target === "mass" ? "rate" : "mass", known]
  const errors: Partial<Record<Field, "tooLong" | "positive">> = {}
  const factor = (key: Field) => units[key][selected[key]]!
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    if (text.length > 48) {
      errors[key] = "tooLong"
      return
    }
    const raw = readCell(text, lang)
    const n = raw && new D(raw)
    if (n && n.gt(0)) return n.times(factor(key))
    if (editing === key && ((n && n.isZero()) || /^[.,٫．，]$/.test(text)))
      return
    errors[key] = "positive"
    return undefined
  }
  const a = read(fields[0]),
    b = read(fields[1])
  if (!a || !b) return { fields, errors }
  const angular =
    target === "motion"
      ? b.div(a).sqrt()
      : known === "period"
        ? tau.div(b)
        : tau.times(b)
  // Avoid a round trip through 2π at a rounding midpoint.
  const frequency =
    target === "motion"
      ? angular.div(tau)
      : known === "frequency"
        ? b
        : b.pow(-1)
  const period =
    target === "motion" ? tau.div(angular) : known === "period" ? b : b.pow(-1)
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  function row(key: Field | "angular", n: Decimal, unit: string) {
    return { key, value: format.format(n.toFixed() as `${number}`), unit }
  }
  const rows = [
    row("frequency", frequency, defaults.frequency),
    row("period", period, defaults.period),
    row("angular", angular, "rad/s"),
  ]
  if (target !== "motion") {
    const solved =
      target === "mass" ? a.div(angular.pow(2)) : a.times(angular.pow(2))
    rows.unshift(row(target, solved.div(factor(target)), selected[target]))
  }
  return { fields, errors, rows }
}
