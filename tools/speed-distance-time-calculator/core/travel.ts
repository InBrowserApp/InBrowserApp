import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const Value = Decimal.clone({ precision: 80 })
// Meters and meters per hour keep the conversion factors exact.
const lengths = { km: 1000, mi: 1609.344, m: 1, nmi: 1852, ft: 0.3048 }
const rates = {
  "km/h": 1000,
  mph: 1609.344,
  "m/s": 3600,
  kn: 1852,
  "ft/s": 1097.28,
}
const pairs = {
  km: "km/h",
  mi: "mph",
  m: "m/s",
  nmi: "kn",
  ft: "ft/s",
} as const
export const units = {
  distanceUnit: Object.keys(lengths),
  speedUnit: Object.keys(rates),
}
export const modes = ["speed", "distance", "time"] as const
export const parts = ["hours", "minutes", "seconds"] as const
type TimePart = (typeof parts)[number]
type Mode = (typeof modes)[number]
export type InputData = {
  mode: Mode
  distanceUnit: keyof typeof lengths
  speedUnit: keyof typeof rates
  distance: string
  speed: string
  hours: string
  minutes: string
  seconds: string
}
export const example: InputData = {
  mode: "speed",
  distanceUnit: "km",
  speedUnit: "km/h",
  distance: "150",
  speed: "60",
  hours: "2",
  minutes: "30",
  seconds: "",
}
export const blank = {
  distance: "",
  speed: "",
  hours: "",
  minutes: "",
  seconds: "",
}

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text || text.length > 32 || /[eE]/.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new Value(parsed.value) : null
}

function clock(seconds: Decimal) {
  if (seconds.lt(0.5)) return "< 0:00:01"
  const whole = seconds.round()
  return [
    whole.divToInt(3600).toFixed(),
    whole.divToInt(60).mod(60).toFixed().padStart(2, "0"),
    whole.mod(60).toFixed().padStart(2, "0"),
  ].join(":")
}

export function calculate(input: InputData, lang: string) {
  const { mode } = input
  const errors: {
    speed?: boolean
    distance?: boolean
    time?: readonly TimePart[]
  } = {}
  function quantity(key: "distance" | "speed", factor: number) {
    if (mode === key || !input[key].trim()) return null
    const value = read(input[key], lang)
    if (!value?.gt(0)) {
      errors[key] = true
      return null
    }
    return value.times(factor)
  }
  const distance = quantity("distance", lengths[input.distanceUnit])
  const speed = quantity("speed", rates[input.speedUnit])
  let time = null
  if (mode !== "time" && parts.some((k) => input[k].trim())) {
    const invalid: TimePart[] = []
    let seconds = new Value(0)
    const factors = { hours: 3600, minutes: 60, seconds: 1 }
    for (const k of parts) {
      const n = read(input[k].trim() || "0", lang)
      if (!n || n.lt(0) || (k !== "seconds" && !n.isInteger())) invalid.push(k)
      else seconds = seconds.plus(n.times(factors[k]))
    }
    if (invalid.length) errors.time = invalid
    else if (seconds.isZero()) errors.time = parts
    else time = seconds
  }
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 10 })
  function number(n: Decimal) {
    if (n.lt(0.000001) || n.gte(1e12)) return n.toExponential(9)
    return format.format(n.toSignificantDigits(10).toNumber())
  }
  function convert(n: Decimal, units: Record<string, number>, first?: string) {
    const entries = Object.entries(units)
    if (first)
      entries.sort(([a], [b]) => Number(b === first) - Number(a === first))
    return entries.map(([unit, factor]) => number(n.div(factor)) + " " + unit)
  }
  let results: string[] = []
  if (distance && time)
    results = convert(
      distance.times(3600).div(time),
      rates,
      pairs[input.distanceUnit]
    )
  if (speed && time)
    results = convert(
      speed.times(time).div(3600),
      lengths,
      Object.entries(pairs).find(([, u]) => u === input.speedUnit)![0]
    )
  if (distance && speed) {
    const seconds = distance.times(3600).div(speed)
    results = [clock(seconds), ...convert(seconds, { h: 3600, min: 60, s: 1 })]
  }
  return { errors, results }
}
