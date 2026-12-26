import { parseDecimalText } from "@workspace/localized-number"

export const dimensions = ["mm", "inch", "area"] as const
export type Dimension = (typeof dimensions)[number]

export const chart = Array.from({ length: 44 }, (_, i) => {
  const n = i - 3
  const mm = 0.127 * 92 ** ((36 - n) / 39)
  return {
    awg: n <= 0 ? `${1 - n}/0` : String(n),
    mm,
    inch: mm / 25.4,
    area: (Math.PI * mm ** 2) / 4,
  }
})

export const precision = 5

export function lookup(unit: Dimension, raw: string, lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind === "empty") return "empty"
  if (parsed.kind !== "valid" || Number(parsed.value) <= 0) return "invalid"
  const value = Number(parsed.value)
  const min = chart[chart.length - 1]![unit]
  const max = chart[0]![unit]
  // Accept both nominal endpoints and their rounded chart labels.
  if (
    value < Math.min(min, Number(min.toPrecision(precision))) ||
    value > Math.max(max, Number(max.toPrecision(precision)))
  )
    return "range"
  return chart.reduce((best, row) =>
    Math.abs(row[unit] - value) < Math.abs(best[unit] - value) ? row : best
  )
}
