/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const fields = ["height", "time", "speed"] as const
export type Field = (typeof fields)[number]
export const gravity = { earth: 9.80665, moon: 1.62, mars: 3.71 }
export type Body = keyof typeof gravity
export const defaults = { height: "m", time: "s", speed: "m/s" }
export const units: Record<Field, Record<string, number>> = {
  height: { m: 1, cm: 0.01, km: 1000, ft: 0.3048, in: 0.0254 },
  time: { s: 1, ms: 0.001, min: 60 },
  // Scale speeds to km/h so every conversion factor is an exact decimal.
  speed: { "m/s": 3.6, "km/h": 1, "ft/s": 1.09728, mph: 1.609344 },
}

// Keep guard digits for squared 48-character inputs and conversions.
const D = Decimal.clone({ precision: 120 })

export function calculate(
  field: Field,
  text: string,
  selected: typeof defaults,
  body: Body,
  lang: string
) {
  const raw = text.trim()
  if (!raw) return {}
  if (raw.length > 48) return { error: "tooLong" as const }
  const parsed = readCell(raw, lang)
  const input = parsed && new D(parsed)
  if (!input || input.lt(0)) return { error: "invalid" as const }

  const g = new D(gravity[body])
  const factor = (key: Field) => units[key][selected[key]]!
  const x = input.mul(factor(field))
  const kmhPerMps = new D(3.6)
  const toSpeed = (mps: Decimal) => mps.mul(kmhPerMps).div(factor("speed"))

  // Derive each result directly. Rounding an intermediate time can change
  // which way a speed at a rounding midpoint is displayed.
  let height: Decimal, time: Decimal, speed: Decimal
  switch (field) {
    case "height":
      height = input
      time = x.mul(2).div(g).sqrt().div(factor("time"))
      speed = toSpeed(x.mul(2).mul(g).sqrt())
      break
    case "time":
      height = g.mul(x.pow(2)).div(2).div(factor("height"))
      time = input
      speed = toSpeed(g.mul(x))
      break
    case "speed":
      height = x
        .pow(2)
        .div(g.mul(2).mul(kmhPerMps.pow(2)).mul(factor("height")))
      time = x.div(g.mul(kmhPerMps).mul(factor("time")))
      speed = input
      break
  }

  const formatter = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const format = (value: Decimal) =>
    formatter.format(value.toFixed() as `${number}`)
  return {
    result: {
      height: format(height),
      time: format(time),
      speed: format(speed),
    },
  }
}
