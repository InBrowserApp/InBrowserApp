/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 48 })
const factors = { scaleMm: 1, scaleIn: 25.4, halfMm: 2, halfIn: 50.8 }
export type Field = keyof typeof factors
export type Input = { field: Field; value: string; count: string }
export const example: Input = { field: "scaleMm", value: "650", count: "24" }

// Calculate each slot from the nut. The octave positions use exact powers of two.
const positions = Array.from({ length: 48 }, (_, i) =>
  new D(1).minus(new D(2).pow(new D(-i - 1).div(12)))
)

function positive(raw: string, lang: string) {
  const text = raw.trim()
  if (text.length > 12 || /[eE]/.test(text)) return
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const value = new D(parsed.value)
  return value.gt(0) ? value : undefined
}

function fixed(n: Decimal, digits: number) {
  return n.lt(0.01) ? n.toSignificantDigits(4).toFixed() : n.toFixed(digits)
}

export function calculate(input: Input, lang: string) {
  const measurement = positive(input.value, lang)
  const scale = measurement?.times(factors[input.field])
  const count = positive(input.count, lang)
  const length =
    count?.isInteger() && count.lte(positions.length) ? count.toNumber() : 0
  const invalid = !!input.value.trim() && !scale
  const range = !!input.count.trim() && !length
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  const local = (v: string) => format.format(v as `${number}`)

  function value(field: Field) {
    if (field === input.field) return input.value
    if (!scale) return ""
    return local(fixed(scale.div(factors[field]), field.endsWith("Mm") ? 3 : 4))
  }

  const rows = scale
    ? positions.slice(0, length).map((fraction, i) => {
        const position = scale.times(fraction)
        const gap = scale.times(fraction.minus(positions[i - 1] ?? 0))
        const raw = [
          String(i + 1),
          fixed(position, 3),
          fixed(gap, 3),
          fixed(position.div(factors.scaleIn), 4),
          fixed(gap.div(factors.scaleIn), 4),
        ]
        return { fraction: fraction.toNumber(), raw, cells: raw.map(local) }
      })
    : []
  return { invalid, range, value, rows }
}
