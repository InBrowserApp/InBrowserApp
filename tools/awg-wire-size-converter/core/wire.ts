import { parseDecimalText } from "@workspace/localized-number"

export const dimensions = ["mm", "inch", "area"] as const
export type Dimension = (typeof dimensions)[number]

function dimensionsFor(mm: number) {
  return { mm, inch: mm / 25.4, area: (Math.PI * mm ** 2) / 4 }
}

export const chart = Array.from({ length: 44 }, (_, i) => {
  const n = i - 3
  const mm = 0.127 * 92 ** ((36 - n) / 39)
  return {
    awg: n <= 0 ? `${1 - n}/0` : String(n),
    ...dimensionsFor(mm),
  }
})

export const precision = 5
const inputPrecision = 10

function read(raw: string, lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return parsed.kind
  const value = Number(parsed.value)
  return value > 0 ? value : "invalid"
}

function convert(source: Dimension, value: number, target: Dimension) {
  if (source === target) return value
  const mm =
    source === "area"
      ? Math.sqrt(value / Math.PI) * 2
      : source === "inch"
        ? value * 25.4
        : value
  return dimensionsFor(mm)[target]
}

export function convertInput(
  source: Dimension,
  raw: string,
  target: Dimension,
  lang: string
) {
  if (source === target) return raw
  const value = read(raw, lang)
  if (typeof value !== "number") return ""
  const converted = convert(source, value, target)
  return Number.isFinite(converted)
    ? converted.toLocaleString(lang, {
        maximumSignificantDigits: inputPrecision,
        useGrouping: false,
      })
    : ""
}

// A rounded endpoint in any column must still work after conversion and paste.
function endpointValues(row: (typeof chart)[number], unit: Dimension) {
  return dimensions.map((source) => {
    const label = Number(row[source].toPrecision(precision))
    return Number(convert(source, label, unit).toPrecision(inputPrecision))
  })
}

export function lookup(
  unit: Dimension,
  raw: string,
  lang: string,
  target = unit
) {
  const value = read(raw, lang)
  if (typeof value !== "number") return value
  const first = chart[0]!
  const last = chart[chart.length - 1]!
  if (
    value < Math.min(last[unit], ...endpointValues(last, unit)) ||
    value > Math.max(first[unit], ...endpointValues(first, unit))
  )
    return "range"
  // Validate the original measurement once, then compare in the displayed unit.
  const measured = convert(unit, value, target)
  return chart.reduce((best, row) =>
    Math.abs(row[target] - measured) < Math.abs(best[target] - measured)
      ? row
      : best
  )
}
