import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 56 })
const gallon = "3.785411784"
export const volumes = { "m³": 1000, L: 1, "US gal": gallon }
export const flows = {
  "m³/h": 1000,
  "L/min": 60,
  "L/h": 1,
  "US gal/min": new D(gallon).mul(60),
  "US gal/h": gallon,
}
export const primary = ["volume", "flow", "target"] as const
export type Field = (typeof primary)[number] | "second" | "hours" | "minutes"
export type Settings = Record<Field, string> & {
  volumeUnit: keyof typeof volumes
  flowUnit: keyof typeof flows
  secondUnit: keyof typeof flows
  fixed: boolean
}
export const example: Settings = {
  volume: "48",
  flow: "8",
  target: "1",
  volumeUnit: "m³",
  flowUnit: "m³/h",
  secondUnit: "m³/h",
  fixed: false,
  second: "12",
  hours: "2",
  minutes: "0",
}
export function calculate(s: Settings, lang: string) {
  const errors = new Set<Field>()
  function read(k: Field) {
    const raw = s[k].trim()
    if (!raw) return
    const timer = k === "hours" || k === "minutes"
    const p =
      raw.length <= 24
        ? parseDecimalText(
            raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    if (p?.kind === "valid" && /^\d+(?:\.\d{0,4})?$/.test(p.value)) {
      const n = new D(p.value)
      if (
        timer
          ? n.isInteger() && n.lt(k === "hours" ? 25 : 60)
          : n.gt(0) && n.lte(k === "target" ? 100 : 1e8)
      )
        return n
    }
    errors.add(k)
    return undefined
  }
  const volume = read("volume")
  const flow = read("flow")
  const target = read("target")
  const second = s.fixed ? read("second") : null
  let fixed = 0
  if (s.fixed) {
    fixed = Number(read("hours") ?? 0) * 60 + Number(read("minutes") ?? 0)
    if (
      fixed > 1440 ||
      (!fixed &&
        !errors.has("hours") &&
        !errors.has("minutes") &&
        (s.hours.trim() || s.minutes.trim()))
    ) {
      errors.add("hours")
      errors.add("minutes")
    }
  }
  if (
    !volume ||
    !flow ||
    !target ||
    errors.size ||
    (s.fixed && (!second || !fixed))
  )
    return { errors, result: null }

  // Work in liter-minutes per hour so the fixed interval never introduces a repeating decimal.
  const factor = volumes[s.volumeUnit]
  const pool = volume.mul(factor).mul(60)
  const rate = flow.mul(flows[s.flowUnit])
  const goal = pool.mul(target)
  const credited = second
    ? second.mul(flows[s.secondUnit]).mul(fixed)
    : new D(0)
  const left = D.max(goal.minus(credited), 0)
  const minutes = left.div(rate).ceil()
  const total = minutes.plus(fixed)
  const amount = (n: Decimal) => n.div(60).div(factor)
  return {
    errors,
    result: {
      one: pool.div(rate).ceil(),
      minutes,
      total,
      fixed: new D(fixed),
      met: left.isZero(),
      over: total.gt(1440),
      goal: amount(goal),
      credited: amount(credited),
      left: amount(left),
    },
  }
}
