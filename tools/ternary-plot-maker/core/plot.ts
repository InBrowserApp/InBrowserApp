import { parseDecimalText } from "@workspace/localized-number"
import { writeCsv } from "@workspace/record-csv"

export const example =
  "S1;2;3;5\nS2;6;2;2\nS3;3;6;1\nS4;1;1;8\nS5;2;1;2\nS6;1;4;2"
export const keys = ["A", "B", "C"] as const

export function label(value: string) {
  return value
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

// Integer ten-thousandths keep each sum and the percentage rounding exact.
const scale = 10000
function amount(raw: string, lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^\+?(?:\d{1,9}(?:\.\d{0,4})?|\.\d{1,4})$/.test(parsed.value)
  )
    return
  return Math.round(Number(parsed.value) * scale)
}

export type Sample = {
  name: string
  amounts: number[]
  total: number
  shares: string[]
  sum: string
}

export function analyze(text: string, lang: string) {
  const limit = { kind: "limit" } as const
  if (text.length > 30000) return limit
  const samples: Sample[] = []
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  let width: number | undefined
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (samples.length === 200) return limit
    const line = i + 1
    const cells = row.split(/[\t;；]/)
    width ??= cells.length
    const name =
      width === 4 ? label(cells.shift()!) : String(samples.length + 1)
    if (cells.length !== 3 || !name) return { kind: "columns", line } as const
    if ([...name].length > 32) return limit
    const amounts: number[] = []
    for (const cell of cells) {
      const value = amount(cell, lang)
      if (value === undefined) return { kind: "invalid", line } as const
      amounts.push(value)
    }
    const total = amounts.reduce((a, b) => a + b)
    if (!total) return { kind: "zero", line } as const
    const denominator = BigInt(total)
    const shares = amounts.map((value) => {
      const rounded = Number(
        (BigInt(value) * 20000n + denominator) / (2n * denominator)
      )
      if (value > 0 && !rounded) return "<" + percent.format(0.0001)
      if (value < total && rounded === 10000)
        return ">" + percent.format(0.9999)
      return percent.format(rounded / 10000)
    })
    samples.push({
      name,
      amounts,
      total,
      shares,
      sum: number.format(total / scale),
    })
  }
  return samples.length
    ? ({ kind: "valid", samples } as const)
    : ({ kind: "empty" } as const)
}

export function csv(
  samples: Sample[],
  axes: string[],
  sample: string,
  total: string
) {
  const data = writeCsv(
    [sample, total, ...axes.map((axis) => axis + " (%)")],
    samples.map((row) => [
      row.name,
      row.total / scale,
      ...row.amounts.map((v) => (100 * v) / row.total),
    ]),
    /^[=+@\-＝＋＠－]/u
  )
  return new Blob(["\uFEFF", data], { type: "text/csv;charset=utf-8" })
}
