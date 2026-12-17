import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

const scale = 10000

function axis(values: number[], zero: boolean) {
  let low = Math.min(...values)
  let high = Math.max(...values)
  if (zero) {
    low = Math.min(low, 0)
    high = Math.max(high, 0)
  }
  if (low === high) {
    const padding = Math.max(scale, Math.ceil(Math.abs(low) * 0.05))
    low -= padding
    high += padding
  }
  // Work in ten-thousandths so close readings at a high baseline stay distinct.
  const rough = (high - low) / 5
  const power = 10 ** Math.max(0, Math.floor(Math.log10(rough)))
  const step = [1, 2, 5, 10].find((n) => n * power >= rough)! * power
  const start = Math.floor(low / step) * step
  const end = Math.ceil(high / step) * step
  return {
    start,
    end,
    ticks: Array.from(
      { length: (end - start) / step + 1 },
      (_, i) => start + i * step
    ),
  }
}

function label(s: string) {
  return s
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

export function analyze(text: string, lang: string, zero: boolean) {
  if (text.length > 12000) return { kind: "limit" } as const
  if (!text.trim()) return { kind: "empty" } as const
  let rows: string[][]
  try {
    // A decimal comma can look like a column boundary in every row.
    // Prefer consistent spreadsheet separators when no quotes or directive disambiguate them.
    const records = text.trimEnd().split(/\r\n?|\n/)
    const separator = /"|^\uFEFF?sep=/i.test(text)
      ? undefined
      : ["\t", ";"].find((delimiter) => {
          const width = records[0]!.split(delimiter).length
          return (
            width > 1 &&
            records.every((row) => row.split(delimiter).length === width)
          )
        })
    rows = parseCsv(text, "", "utf-8", separator).rows
  } catch {
    return { kind: "format" } as const
  }
  const [xName, ...names] = rows.shift()!.map(label)
  if (
    !xName ||
    !names.length ||
    names.length > 4 ||
    names.includes("") ||
    new Set(names).size !== names.length
  )
    return { kind: "header" } as const
  if (
    rows.length < 2 ||
    rows.length > 60 ||
    [xName, ...names].some((s) => Array.from(s).length > 20)
  )
    return { kind: "limit" } as const
  const labels: string[] = []
  const series = names.map((name) => ({ name, values: [] as number[] }))
  for (const [i, row] of rows.entries()) {
    const x = label(row[0]!)
    if (Array.from(x).length > 20) return { kind: "limit" } as const
    const invalid = { kind: "invalid", row: i + 2 } as const
    if (!x || row.length !== names.length + 1) return invalid
    labels.push(x)
    for (const [j, line] of series.entries()) {
      const parsed = parseDecimalText(row[j + 1]!, lang, {
        allowGrouping: false,
      })
      if (
        parsed.kind !== "valid" ||
        !/^[-+]?\d{1,9}(?:\.\d{0,4})?$/.test(parsed.value)
      )
        return invalid
      line.values.push(Math.round(Number(parsed.value) * scale) || 0)
    }
  }
  const { start, end, ticks } = axis(
    series.flatMap((s) => s.values),
    zero
  )
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const value = (n: number) => format.format(n / scale)
  const ratio = (n: number) => (end - n) / (end - start)
  return {
    kind: "valid",
    xName,
    labels,
    ticks: ticks.map((n) => ({
      text: value(n),
      ratio: ratio(n),
      zero: n === 0,
    })),
    series: series.map((s) => ({
      name: s.name,
      points: s.values.map((n) => ({ text: value(n), ratio: ratio(n) })),
    })),
  } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
