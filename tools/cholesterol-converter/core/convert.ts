import { readCell } from "@workspace/localized-number/cells"
import { Decimal } from "decimal.js"

export const tests = ["total", "ldl", "hdl", "tg"] as const
export const units = ["mg/dL", "mmol/L"] as const
export type Test = (typeof tests)[number]
export type Unit = (typeof units)[number]
export type Reading = { source: Unit; raw: string }

export function convert(test: Test, reading: Reading, lang: string) {
  const { source, raw } = reading
  const text = raw.trim()
  if (!text) return
  const value = text.length <= 16 ? readCell(text, lang) : null
  if (value === null || !/^\d{1,5}(?:\.\d{0,4})?$/.test(value)) return "invalid"

  const input = new Decimal(value)
  if (input.gt(99999)) return "invalid"

  // NHANES LBDTRSI and LBDLDLSI use different mass-to-molar factors.
  const factor = test === "tg" ? "0.01129" : "0.02586"
  const fromMass = source === "mg/dL"
  const output = fromMass ? input.times(factor) : input.div(factor)
  const digits = fromMass ? 2 : 1
  const rounded = output.toDecimalPlaces(digits)
  const converted =
    rounded.isZero() && !output.isZero()
      ? output.toNumber().toLocaleString(lang, { maximumSignificantDigits: 2 })
      : rounded.toNumber().toLocaleString(lang, {
          maximumFractionDigits: digits,
          useGrouping: false,
        })

  return fromMass
    ? { "mg/dL": raw, "mmol/L": converted }
    : { "mg/dL": converted, "mmol/L": raw }
}
