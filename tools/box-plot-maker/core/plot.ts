/// <reference lib="es2023.array" />
/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 32 })
export const example = "1 2 3 4 5 6 7 8 20"

export function analyze(text: string, lang: string) {
  if (text.length > 200000) return { kind: "limit" } as const
  const decimalComma = new Intl.NumberFormat(lang).format(1.1).includes(",")
  const separator = decimalComma ? /[\s;؛；]+/u : /[\s;؛；,،，]+/u
  const tokens = text.split(separator).filter(Boolean)
  if (tokens.length > 10000) return { kind: "limit" } as const
  const values: Decimal[] = []
  for (const token of tokens) {
    const parsed =
      token.length > 32
        ? null
        : parseDecimalText(token.replaceAll("−", "-"), lang, {
            allowGrouping: false,
          })
    if (
      parsed?.kind !== "valid" ||
      !/^[-+]?\d{1,12}(?:\.\d{0,6})?$/.test(parsed.value)
    )
      return { kind: "invalid", position: values.length + 1 } as const
    values.push(new D(parsed.value))
  }
  const count = values.length
  if (count < 2) return { kind: "empty" } as const
  values.sort((a, b) => a.cmp(b))
  function quantile(p: number) {
    const position = (count - 1) * p
    const index = Math.floor(position)
    const lower = values[index]!,
      upper = values[Math.ceil(position)]!
    return lower.plus(upper.minus(lower).times(position - index))
  }
  const min = values[0]!,
    max = values[count - 1]!
  const q1 = quantile(0.25),
    median = quantile(0.5),
    q3 = quantile(0.75)
  const iqr = q3.minus(q1)
  const margin = iqr.times(1.5)
  const lower = q1.minus(margin),
    upper = q3.plus(margin)
  const low = values.find((v) => v.gte(lower))!
  const high = values.findLast((v) => v.lte(upper))!
  const outside = values.filter((v) => v.lt(low) || v.gt(high))
  const range = max.minus(min)
  const x = (v: Decimal) =>
    range.isZero() ? 300 : 24 + v.minus(min).div(range).times(552).toNumber()
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  })
  const label = (v: Decimal) =>
    format.format(v.isZero() ? 0 : (v.toFixed() as `${number}`))
  const stats = {
    count: format.format(count),
    min: label(min),
    q1: label(q1),
    median: label(median),
    q3: label(q3),
    max: label(max),
    iqr: label(iqr),
    low: label(low),
    high: label(high),
    outliers: format.format(outside.length),
  }
  const ticks = range.isZero() ? [min] : [min, min.plus(range.div(2)), max]
  return {
    kind: "valid",
    stats,
    ticks: ticks.map((t) => ({ x: x(t), text: label(t) })),
    low: x(low),
    q1: x(q1),
    median: x(median),
    q3: x(q3),
    high: x(high),
    markers: [...new Set(outside.map(x))],
  } as const
}
