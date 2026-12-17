/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const example = "50 55 60 64 65 70 71 72 74 78 80 82 83 85 90 100"

export function parseSample(text: string, lang: string) {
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
  const min = D.min(...values)
  const max = D.max(...values)
  const range = max.minus(min)
  const auto = range.isZero() ? 1 : 1 + Math.ceil(Math.log2(count))
  return { kind: "valid", values, min, range, auto } as const
}

export function histogram(
  sample: Extract<ReturnType<typeof parseSample>, { kind: "valid" }>,
  lang: string,
  requested: number | null
) {
  const { values, min, range, auto } = sample
  const constant = range.isZero()
  const bins = constant ? 1 : (requested ?? auto)
  const counts = Array<number>(bins).fill(0)
  for (const value of values) {
    // Scale before dividing so a value on an internal edge enters the next bin.
    const index = constant
      ? 0
      : Math.min(
          bins - 1,
          value.minus(min).times(bins).divToInt(range).toNumber()
        )
    counts[index]!++
  }
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 10,
    useGrouping: false,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const edges = Array.from({ length: bins + 1 }, (_, i) => {
    const edge = min.plus(range.times(i).div(bins))
    return format.format(edge.isZero() ? 0 : (edge.toFixed() as `${number}`))
  })
  const rows = counts.map((n, i) => ({
    interval: constant
      ? edges[0]!
      : "[" + edges[i] + "; " + edges[i + 1] + (i === bins - 1 ? "]" : ")"),
    count: n,
    frequency: format.format(n),
    share: percent.format(n / values.length),
  }))
  return {
    rows,
    edges,
    constant,
    total: format.format(values.length),
    all: percent.format(1),
  }
}
