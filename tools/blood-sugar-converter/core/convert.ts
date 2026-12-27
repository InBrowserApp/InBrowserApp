import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const units = [
  { symbol: "mg/dL", factor: 1, digits: 0, min: 1, max: 1800 },
  { symbol: "mmol/L", factor: 18, digits: 1, min: 0.1, max: 100 },
  { symbol: "g/L", factor: 100, digits: 2, min: 0.01, max: 18 },
] as const

export type Unit = (typeof units)[number]

export function convert(raw: string, source: Unit, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return
  if (text.length > 16 || /e/i.test(text)) return "format"
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return "format"
  const value = new Decimal(parsed.value)
  if (value.lt(source.min) || value.gt(source.max)) return "range"

  // Use the original reading for both outputs, without intermediate rounding.
  const mg = value.times(source.factor)
  return units.map(({ symbol, factor, digits }) =>
    symbol === source.symbol
      ? raw.trim()
      : mg.div(factor).toDecimalPlaces(digits).toNumber().toLocaleString(lang, {
          useGrouping: false,
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        })
  )
}
