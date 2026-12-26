import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Source = "percent" | "ifcc"

export function convert(raw: string, source: Source, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return
  if (text.length > 32 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const value = new Decimal(parsed.value)
  const [min, max] =
    source === "percent" ? ([3, 20] as const) : ([9, 195] as const)
  if (value.lt(min) || value.gt(max)) return null

  // Use the NGSP master equation in both directions, without rounding its inverse.
  const percent =
    source === "percent" ? value : value.times("0.09148").plus("2.152")
  const ifcc = source === "ifcc" ? value : percent.minus("2.152").div("0.09148")
  const rounded = percent.toDecimalPlaces(1)
  // Limit the estimate to the displayed A1C span in ADAG Table 2.
  const glucose =
    rounded.gte(5) && rounded.lte(12)
      ? percent.times("28.7").minus("46.7")
      : null
  const oneDigit = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format
  const whole = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format
  return {
    percent: oneDigit(rounded.toNumber()),
    ifcc: whole(ifcc.round().toNumber()),
    glucose: glucose
      ? {
          mg: whole(glucose.round().toNumber()),
          mmol: oneDigit(glucose.div(18).toDecimalPlaces(1).toNumber()),
        }
      : null,
  }
}
