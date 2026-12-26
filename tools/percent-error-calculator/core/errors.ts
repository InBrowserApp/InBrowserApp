import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

function read(raw: string, lang: string) {
  const parsed = parseDecimalText(raw.replaceAll("−", "-"), lang)
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function calculate(reference: string, readings: string, lang: string) {
  const target = read(reference, lang)
  if (!target) return { kind: reference.trim() ? "invalid" : "empty" } as const
  const rows = []
  for (const [index, line] of readings.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    if (rows.length === 1000) return { kind: "limit" } as const
    const value = read(line, lang)
    if (!value) return { kind: "line", line: index + 1 } as const
    const absolute = value.minus(target).abs()
    const relative = target.isZero() ? null : absolute.div(target.abs())
    rows.push({ reading: line.trim(), absolute, relative })
  }
  return { kind: "valid", rows, zero: target.isZero() } as const
}

export function formatter(lang: string) {
  const numbers = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 15,
  })
  const percentages = new Intl.NumberFormat(lang, {
    style: "percent",
    useGrouping: false,
    maximumSignificantDigits: 15,
  })
  return (value: Decimal | null, percent = false) => {
    if (!value) return "—"
    const scaled = percent ? value.times(100) : value
    if (scaled.e < -6 || scaled.e > 14)
      return (
        scaled.toSignificantDigits(15).toExponential() + (percent ? "%" : "")
      )
    const format = percent ? percentages : numbers
    return (format.format as (input: string | number) => string)(
      value.toString()
    )
  }
}
