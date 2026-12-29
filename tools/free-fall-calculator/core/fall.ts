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
  speed: { "m/s": 1, "km/h": 1, "ft/s": 0.3048, mph: 0.44704 },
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
  // Treat km/h as a ratio to avoid rounding the repeating conversion 1/3.6.
  const x = input.mul(factor(field))
  const divisor = selected[field] === "km/h" ? new D(3.6) : new D(1)
  const time =
    field === "height"
      ? x.mul(2).div(g).sqrt()
      : field === "speed"
        ? x.div(g.mul(divisor))
        : x
  const height =
    field === "time"
      ? g.mul(x.pow(2)).div(2)
      : field === "speed"
        ? x.pow(2).div(g.mul(2).mul(divisor.pow(2)))
        : x
  const speedSI = field === "height" ? x.mul(2).mul(g).sqrt() : g.mul(time)
  const speed =
    field === "speed"
      ? input
      : selected.speed === "km/h"
        ? speedSI.mul(3.6)
        : speedSI.div(factor("speed"))

  const formatter = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const format = (value: Decimal) =>
    formatter.format(value.toFixed() as `${number}`)
  return {
    result: {
      height: format(height.div(factor("height"))),
      time: format(time.div(factor("time"))),
      speed: format(speed),
    },
  }
}
