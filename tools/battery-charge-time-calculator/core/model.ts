/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const capacityUnits = ["mAh", "Ah", "Wh"] as const
export const rateUnits = ["mA", "A", "W"] as const
export const blank = {
  capacity: "",
  rate: "",
  voltage: "",
  start: "",
  target: "",
  minutes: "",
  efficiency: "",
}
export type Field = keyof typeof blank
export type InputValues = typeof blank & {
  mode: "timeMode" | "levelMode"
  capacityUnit: (typeof capacityUnits)[number]
  rateUnit: (typeof rateUnits)[number]
}
export const example: InputValues = {
  capacity: "100",
  capacityUnit: "Ah",
  rate: "10",
  rateUnit: "A",
  voltage: "",
  start: "20",
  target: "80",
  minutes: "90",
  efficiency: "100",
  mode: "timeMode",
}
const D = Decimal.clone({ precision: 80 })
type Issue = "positive" | "percent" | "efficiencyError" | "order"

function duration(seconds: Decimal, lang: string) {
  const unit = (value: Decimal, unit: string) =>
    new Intl.NumberFormat(lang, { style: "unit", unit }).format(
      value.toFixed() as `${number}`
    )
  const total = seconds.round()
  if (total.isZero())
    return seconds.isZero()
      ? unit(total, "minute")
      : "< " + unit(new D(1), "second")
  const parts = []
  for (const [name, size] of [
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ] as const) {
    const count = total.divToInt(size)
    const value = size === 3600 ? count : count.mod(60)
    if (!value.isZero()) parts.push(unit(value, name))
  }
  return parts.join(" ")
}

export function calculate(input: InputValues, lang: string) {
  const power = input.rateUnit === "W"
  const energy = input.capacityUnit === "Wh"
  const needsVoltage = power !== energy
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 16 && !/[eE]/.test(raw) ? parseDecimalText(raw, lang) : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (key === "start" || key === "target") {
      if (!n || n.lt(0) || n.gt(100)) errors[key] = "percent"
    } else if (key === "efficiency") {
      if (!n || n.lte(0) || n.gt(100)) errors[key] = "efficiencyError"
    } else if (!n || n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n?.abs()
  }
  const capacity = read("capacity"),
    rate = read("rate"),
    start = read("start"),
    efficiency = read("efficiency")
  const voltage = needsVoltage ? read("voltage") : new D(1)
  const timed = input.mode === "timeMode"
  const goal = read(timed ? "target" : "minutes")
  if (timed && goal && start && goal.lt(start)) errors.target = "order"
  const state = { errors, needsVoltage }
  if (
    !capacity ||
    !rate ||
    !start ||
    !efficiency ||
    !voltage ||
    !goal ||
    errors.target
  )
    return { ...state, result: undefined }

  // Match both sides in Ah and A, or Wh and W. Convert only the charge side.
  const base = capacity
    .div(input.capacityUnit === "mAh" ? 1000 : 1)
    .times(energy ? 1 : voltage)
  const net = rate
    .div(input.rateUnit === "mA" ? 1000 : 1)
    .times(power ? 1 : voltage)
    .times(efficiency)
  const perPoint = base.times(60)
  const elapsed = (change: Decimal) =>
    duration(change.times(perPoint).times(60).div(net), lang)
  const remaining = new D(100).minus(start)
  const points = timed
    ? goal.minus(start)
    : D.min(remaining, goal.times(net).div(perPoint))
  const added = points.times(capacity).div(100)
  const level = start.plus(points)
  const fmt = (n: Decimal, options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(lang, options).format(n.toFixed() as `${number}`)
  const levelText = fmt(level.div(100), {
    style: "percent",
    maximumFractionDigits: 2,
  })
  return {
    ...state,
    result: {
      answer: timed
        ? elapsed(points)
        : level.lt(100) && level.gte("99.995")
          ? "< " + levelText
          : level.gt(0) && level.lt("0.005")
            ? "< " +
              fmt(new D("0.0001"), {
                style: "percent",
                maximumFractionDigits: 2,
              })
            : levelText,
      added:
        fmt(
          added,
          added.lt("0.001")
            ? { maximumSignificantDigits: 3 }
            : { maximumFractionDigits: 3 }
        ) +
        " " +
        input.capacityUnit,
      full: elapsed(remaining),
    },
  }
}
