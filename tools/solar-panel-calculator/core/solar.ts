/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const units = {
  usage: "kWh",
  target: "%",
  watts: "W",
  sun: "h",
  loss: "%",
}
export type Field = keyof typeof units
export const periods = { day: 365, month: 12, year: 1 }
export type Inputs = Record<Field, string> & { period: keyof typeof periods }
export function example(lang: string): Inputs {
  return {
    usage: "600",
    period: "month",
    target: "100",
    watts: "400",
    sun: (4.5).toLocaleString(lang),
    loss: "20",
  }
}
const D = Decimal.clone({ precision: 80 })
const rules = {
  usage: "positive",
  target: "percent",
  watts: "positive",
  sun: "hours",
  loss: "lossRange",
} as const
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, (typeof rules)[Field]>> = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length <= 16 && !/[eE]/.test(raw) ? parseDecimalText(raw, lang) : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      n &&
      (key === "loss"
        ? n.gte(0) && n.lt(100)
        : n.gt(0) &&
          (key !== "target" || n.lte(100)) &&
          (key !== "sun" || n.lte(24)))
    )
      return n
    errors[key] = rules[key]
    return undefined
  }
  const usage = read("usage"),
    target = read("target"),
    watts = read("watts"),
    sun = read("sun"),
    loss = read("loss")
  if (!usage || !target || !watts || !sun || !loss)
    return { errors, result: undefined }
  const consumption = usage.mul(periods[input.period])
  const goal = consumption.mul(target).div(100)
  const yieldPerKW = sun.mul(new D(100).minus(loss)).mul(365).div(100)
  const rating = watts.div(1000)
  // Divide by one panel's annual generation before rounding to avoid double rounding.
  const panels = goal.div(yieldPerKW.mul(rating)).ceil()
  const installed = panels.mul(rating)
  const annual = installed.mul(yieldPerKW)
  const regular = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(n: Decimal) {
    return (n.lt(0.001) ? small : regular).format(n.toFixed() as `${number}`)
  }
  return {
    errors,
    result: {
      panels: format(panels),
      required: format(goal.div(yieldPerKW)) + " kW",
      installed: format(installed) + " kW",
      daily: format(annual.div(365)) + " kWh",
      monthly: format(annual.div(12)) + " kWh",
      annual: format(annual) + " kWh",
      coverage: format(annual.mul(100).div(consumption)) + "%",
    },
  }
}
