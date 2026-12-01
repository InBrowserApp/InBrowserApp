import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const StatDecimal = Decimal.clone({ precision: 40 })

function parseValue(text: string, lang: string) {
  const parsed = parseDecimalText(text.replaceAll("−", "-"), lang)
  return parsed.kind === "valid"
    ? ({ kind: "valid", value: new StatDecimal(parsed.value) } as const)
    : parsed
}

function parseDataset(text: string, lang: string) {
  const decimalComma = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .some(({ type, value }) => type === "decimal" && value === ",")
  const separator = decimalComma
    ? /[^\S\u00a0\u202f]+/u
    : /(?:[,،，]|[^\S\u00a0\u202f])+/u
  const fields = text.split(/[;؛；\t\r\n]+/u)
  const values: Decimal[] = []
  for (const field of fields) {
    // Preserve numbers copied as cells, including locale-specific grouping.
    const cell = fields.length > 1 ? parseValue(field, lang) : null
    if (cell?.kind === "valid") {
      values.push(cell.value)
      continue
    }
    for (const token of field.trim().split(separator).filter(Boolean)) {
      const parsed = parseValue(token, lang)
      if (parsed.kind !== "valid") {
        return { kind: "invalid", position: values.length + 1 } as const
      }
      values.push(parsed.value)
    }
  }
  return values.length === 0
    ? ({ kind: "empty" } as const)
    : ({ kind: "valid", values } as const)
}

function parsePercentile(text: string, lang: string) {
  const parsed = parseValue(text, lang)
  if (parsed.kind !== "valid") return parsed
  return parsed.value.lt(0) || parsed.value.gt(100)
    ? ({ kind: "invalid" } as const)
    : parsed
}

function workingDecimal(values: readonly Decimal[]) {
  let highest = -Infinity
  let lowest = Infinity
  for (const value of values) {
    highest = Math.max(highest, value.e)
    lowest = Math.min(lowest, value.e - value.precision() + 1)
  }
  // Retain the input digits through cancellation, with room for intermediate rounding.
  const precision = highest - lowest + String(values.length).length + 20
  return precision > 40 ? Decimal.clone({ precision }) : StatDecimal
}

function percentile(sorted: readonly Decimal[], percentage: Decimal.Value) {
  const requested = new StatDecimal(percentage)
  const Rank = workingDecimal([requested])
  const rank = new Rank(requested).times(sorted.length - 1).div(100)
  const lowerIndex = rank.floor().toNumber()
  const lower = sorted[lowerIndex]!
  const upper = sorted[rank.ceil().toNumber()]!
  const weight = rank.minus(lowerIndex)
  const Interpolate = workingDecimal([lower, upper, weight])
  return new Interpolate(upper).minus(lower).times(weight).plus(lower)
}

function summarize(values: readonly Decimal[]) {
  const count = values.length
  const Accumulator = workingDecimal(values)
  const mean = values
    .reduce((sum, value) => sum.plus(value), new Accumulator(0))
    .div(count)
  const squaredDeviations = values.reduce(
    (sum, value) => sum.plus(value.minus(mean).pow(2)),
    new StatDecimal(0)
  )
  const ordered = [...values].sort((left, right) => left.comparedTo(right))
  return {
    count,
    mean,
    ordered,
    median: percentile(ordered, 50),
    sampleVariance: count > 1 ? squaredDeviations.div(count - 1) : null,
    populationVariance: squaredDeviations.div(count),
  }
}

export { parseDataset, parsePercentile, percentile, summarize }
