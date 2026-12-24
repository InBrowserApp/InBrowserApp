/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const capacityUnits = ["Wh", "kWh", "Ah", "mAh"] as const
export const loadUnits = ["W", "kW", "mW", "A", "mA", "µA"] as const
export type Field = "capacity" | "load" | "voltage" | "share"
export type InputValues = Record<Field, string> & {
  capacityUnit: (typeof capacityUnits)[number]
  loadUnit: (typeof loadUnits)[number]
}
export const example: InputValues = {
  capacity: "500",
  capacityUnit: "Wh",
  load: "60",
  loadUnit: "W",
  voltage: "",
  share: "90",
}
const scale = {
  Wh: 1,
  kWh: 1000,
  Ah: 1,
  mAh: 0.001,
  W: 1,
  kW: 1000,
  mW: 0.001,
  A: 1,
  mA: 0.001,
  µA: 0.000001,
}
const D = Decimal.clone({ precision: 80 })

function duration(hours: Decimal, lang: string) {
  const unit = (n: Decimal, unit: string) =>
    new Intl.NumberFormat(lang, { style: "unit", unit }).format(
      n.toFixed() as `${number}`
    )
  // Round once before splitting so a carry never prints as 60 seconds.
  let seconds = hours.times(3600).round()
  if (seconds.isZero()) return "< " + unit(new D(1), "second")
  const parts = []
  for (const [name, size] of [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ] as const) {
    const count = seconds.divToInt(size)
    if (!count.isZero()) parts.push(unit(count, name))
    seconds = seconds.mod(size)
  }
  return parts.join(" ")
}

export function calculate(input: InputValues, lang: string) {
  const charge = input.capacityUnit.endsWith("Ah")
  const current = input.loadUnit.endsWith("A")
  const needsVoltage = charge !== current
  const errors: Partial<Record<Field, "positive" | "percent">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 16 && !/[eE]/.test(raw) ? parseDecimalText(raw, lang) : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (n && n.gt(0) && (key !== "share" || n.lte(100))) return n
    errors[key] = key === "share" ? "percent" : "positive"
    return undefined
  }
  const capacity = read("capacity"),
    load = read("load"),
    share = read("share")
  const voltage = needsVoltage ? read("voltage") : new D(1)
  const state = { errors, needsVoltage, current }
  if (!capacity || !load || !voltage || !share)
    return { ...state, result: undefined }
  const rated = capacity.mul(scale[input.capacityUnit])
  const draw = load.mul(scale[input.loadUnit])
  // Convert Ah to Wh for a power load, or Wh to Ah for a battery current.
  const numerator = charge ? rated.mul(voltage) : rated
  const denominator = current ? voltage : new D(1)
  const available = numerator.mul(share).div(100)
  const hours = available.div(denominator.mul(draw))
  const ideal = numerator.div(denominator.mul(draw))
  function format(n: Decimal) {
    return new Intl.NumberFormat(
      lang,
      n.lt(0.001)
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: 4 }
    ).format(n.toFixed() as `${number}`)
  }
  return {
    ...state,
    result: {
      runtime: duration(hours, lang),
      hours: format(hours),
      available: format(available.div(denominator)) + (current ? " Ah" : " Wh"),
      ideal: duration(ideal, lang),
    },
  }
}
