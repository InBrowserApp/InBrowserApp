import { parseDecimalText, parseNumber } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Unit = "km" | "mi"
export type Pace = { seconds: number; unit: Unit }
export const km = { km: 1, mi: 1.609344 }
// Equivalent limits in each display unit, rounded to six decimals or whole seconds.
export const limits = {
  km: { min: 0.01, max: 1609.344, seconds: 5999 },
  mi: { min: 0.006214, max: 1000, seconds: 9654 },
}
// Keep products of the course length, two paces and unit conversions exact.
const D = Decimal.clone({ precision: 40 })

export function distance(text: string, unit: Unit, lang: string) {
  const value = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang
  )
  if (value.kind !== "valid") return null
  const length = new D(value.value)
  return length.gte(limits[unit].min) && length.lte(limits[unit].max)
    ? length.times(km[unit])
    : null
}

export function duration(text: string, lang: string, unit: Unit = "km") {
  const input = text.trim().replace(/[０-９：]/g, (c) => c.normalize("NFKC"))
  if (!/^\p{Nd}{1,3}(:\p{Nd}{2})?$/u.test(input)) return null
  const [min, sec = "00"] = input.split(":")
  const m = parseNumber(min!, lang)
  const s = parseNumber(sec, lang)
  if (m.kind !== "valid" || s.kind !== "valid" || s.value >= 60) return null
  const seconds = m.value * 60 + s.value
  return seconds > 0 && seconds <= limits[unit].seconds ? seconds : null
}

export function clock(seconds: number, pace = false) {
  const pad = (value: number) => String(value).padStart(2, "0")
  const minutes = Math.floor(seconds / 60)
  const prefix =
    pace || minutes < 60
      ? String(minutes)
      : Math.floor(minutes / 60) + ":" + pad(minutes % 60)
  return prefix + ":" + pad(seconds % 60)
}

export function convert(pace: Pace, unit: Unit) {
  return new D(pace.seconds)
    .times(km[unit])
    .div(km[pace.unit])
    .round()
    .toNumber()
}

export function plan(
  course: Decimal,
  run: number,
  walk: number,
  running: Pace,
  walking: Pace,
  unit: Unit
) {
  // Multiply all distances by both pace denominators. A run that ends
  // exactly at the finish must not start another walk due to rounding.
  const target = course.times(running.seconds).times(walking.seconds)
  const runSpeed = new D(km[running.unit]).times(walking.seconds)
  const walkSpeed = new D(km[walking.unit]).times(running.seconds)
  const runLength = runSpeed.times(run)
  const cycle = runLength.plus(walkSpeed.times(walk))
  const rounds = target.divToInt(cycle)
  const rest = target.mod(cycle)
  const endsWalking = rest.gt(runLength)
  const runTime = rounds.times(run).plus(endsWalking ? run : 0)
  const walkTime = rounds.times(walk)
  const last = endsWalking ? rest.minus(runLength) : rest
  const speed = endsWalking ? walkSpeed : runSpeed
  const total = runTime.plus(walkTime).times(speed).plus(last)
  const partial = last.div(speed).round()
  return {
    finish: total.div(speed).round().toNumber(),
    average: total.times(km[unit]).div(speed.times(course)).round().toNumber(),
    running: runTime.plus(endsWalking ? 0 : partial).toNumber(),
    walking: walkTime.plus(endsWalking ? partial : 0).toNumber(),
    breaks: rounds.toNumber() + Number(endsWalking),
  }
}
