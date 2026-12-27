import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const scale = { m: 1, km: 1000, mi: 1609.344 }
export type Unit = keyof typeof scale
export const example = {
  distance: "2400",
  unit: "m" as Unit,
  laps: "",
  extra: "",
  track: false,
}
type Inputs = typeof example
export type Field = "distance" | "laps" | "extra"

function read(text: string, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang
  )
  return parsed.kind === "valid" && !/[eE]/.test(parsed.value)
    ? new Decimal(parsed.value)
    : null
}

function pace(meters: number, segment: number) {
  const seconds = Math.round((720 * segment) / meters)
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
}

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, "range" | "lapError" | "extraError">> = {}
  let meters: number
  if (input.track) {
    const laps = read(input.laps, lang)
    const extra = read(input.extra.trim() || "0", lang)
    if (input.laps.trim() && (!laps?.isInteger() || laps.lt(0)))
      errors.laps = "lapError"
    if (!extra || extra.lt(0) || extra.gte(400)) errors.extra = "extraError"
    if (!laps || !extra || errors.laps || errors.extra) return { errors }
    meters = laps.toNumber() * 400 + extra.round().toNumber()
  } else {
    if (!input.distance.trim()) return { errors }
    const distance = read(input.distance, lang)
    if (!distance) return { errors: { distance: "range" as const } }
    meters = distance.times(scale[input.unit]).round().toNumber()
  }
  if (meters < 505 || meters > 5000) {
    errors[input.track ? "laps" : "distance"] = "range"
    return { errors }
  }
  const vo2 = new Decimal(meters).minus(504.9).div(44.73).toDecimalPlaces(1)
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format
  return {
    errors,
    result: {
      meters,
      estimate:
        (vo2.isZero() ? "< " + format(0.1) : format(vo2.toNumber())) +
        " mL/kg/min",
      total: meters.toLocaleString(lang) + " m",
      paceKm: pace(meters, scale.km),
      paceMi: pace(meters, scale.mi),
      lapTime: pace(meters, 400),
    },
  }
}

export function changeMode(
  input: Inputs,
  meters: number | undefined,
  mode: Unit | "track",
  lang: string
): Inputs {
  const track = mode === "track"
  const unit = track ? input.unit : mode
  // Preserve unfinished drafts. A valid conversion replaces the inactive fields.
  if (!meters) return { ...input, track, unit }
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  }).format
  return {
    track,
    unit,
    distance: track ? "" : format(meters / scale[unit]),
    laps: track ? format(Math.floor(meters / 400)) : "",
    extra: track ? format(meters % 400) : "",
  }
}
