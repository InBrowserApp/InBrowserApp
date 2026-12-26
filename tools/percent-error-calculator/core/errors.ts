import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const maxLength = 1024
const digits = 15
// Nonzero inputs have decimal exponents between -324 and 308.
// Allow for that exponent span plus a carry when subtracting opposite signs.
const Measurement = Decimal.clone({ precision: maxLength + 324 + 308 + 1 })
const Ratio = Decimal.clone({ precision: digits })

function read(raw: string, lang: string) {
  // A reference can be repeated in up to 1,000 clipboard rows.
  if (raw.trim().length > maxLength) return null
  const parsed = parseDecimalText(raw.replaceAll("−", "-"), lang, {
    allowGrouping: false,
  })
  return parsed.kind === "valid" ? new Measurement(parsed.value) : null
}

export function calculate(reference: string, readings: string, lang: string) {
  const target = read(reference, lang)
  if (!target) return { kind: reference.trim() ? "invalid" : "empty" } as const
  const denominator = target.abs()
  const zero = denominator.isZero()
  const rows = []
  for (const [index, line] of readings.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    if (rows.length === 1000) return { kind: "limit" } as const
    const value = read(line, lang)
    if (!value) return { kind: "line", line: index + 1 } as const
    const absolute = value.minus(target).abs()
    const relative = zero ? null : new Ratio(absolute).div(denominator)
    rows.push({ reading: line.trim(), absolute, relative })
  }
  return { kind: "valid", rows, zero } as const
}

export function formatter(lang: string) {
  const numbers = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: digits,
  })
  const percentages = new Intl.NumberFormat(lang, {
    style: "percent",
    useGrouping: false,
    maximumSignificantDigits: digits,
  })
  return (value: Decimal | null, percent = false) => {
    if (!value) return "—"
    const scaled = percent ? value.times(100) : value
    if (scaled.e < -6 || scaled.e > 14)
      return (
        scaled.toSignificantDigits(digits).toExponential() +
        (percent ? "%" : "")
      )
    const format = percent ? percentages : numbers
    return (format.format as (input: string | number) => string)(
      value.toString()
    )
  }
}
