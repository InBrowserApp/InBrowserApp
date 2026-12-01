import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const StatDecimal = Decimal.clone({ precision: 40 })

function parseDataset(text: string, lang: string) {
  if (!text.trim()) return { kind: "empty" } as const

  const decimalComma = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .some(({ type, value }) => type === "decimal" && value === ",")
  const separator = decimalComma ? /[;；\s]+/u : /[,;،，；\s]+/u
  const values: Decimal[] = []
  for (const token of text.split(separator).filter(Boolean)) {
    const parsed = parseDecimalText(token.replaceAll("−", "-"), lang)
    if (parsed.kind !== "valid") {
      return { kind: "invalid", position: values.length + 1 } as const
    }
    values.push(new StatDecimal(parsed.value))
  }
  return values.length === 0
    ? ({ kind: "empty" } as const)
    : ({ kind: "valid", values } as const)
}

function parsePercentile(text: string, lang: string) {
  const parsed = parseDecimalText(text.replaceAll("−", "-"), lang)
  if (parsed.kind !== "valid") return parsed
  const value = new StatDecimal(parsed.value)
  return value.lt(0) || value.gt(100)
    ? ({ kind: "invalid" } as const)
    : ({ kind: "valid", value } as const)
}

function percentile(sorted: readonly Decimal[], percentage: Decimal.Value) {
  const rank = new StatDecimal(percentage).times(sorted.length - 1).div(100)
  const lowerIndex = rank.floor().toNumber()
  const lower = sorted[lowerIndex]!
  const upper = sorted[rank.ceil().toNumber()]!
  return lower.plus(upper.minus(lower).times(rank.minus(lowerIndex)))
}

function summarize(values: readonly Decimal[]) {
  const count = values.length
  const origin = values[0]!
  // Center on an observation so a large common offset does not hide the spread.
  const offsets = values.map((value) => value.minus(origin))
  const zero = new StatDecimal(0)
  const center = offsets
    .reduce((sum, value) => sum.plus(value), zero)
    .div(count)
  const squaredDeviations = offsets.reduce(
    (sum, value) => sum.plus(value.minus(center).pow(2)),
    zero
  )
  const ordered = [...values].sort((left, right) => left.comparedTo(right))
  return {
    count,
    mean: origin.plus(center),
    ordered,
    median: percentile(ordered, 50),
    sampleVariance: count > 1 ? squaredDeviations.div(count - 1) : null,
    populationVariance: squaredDeviations.div(count),
  }
}

export { parseDataset, parsePercentile, percentile, summarize }
