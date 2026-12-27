import { parseCsv } from "@workspace/record-csv/table"
import { parseDecimalText } from "@workspace/localized-number"

export const delimiters = { auto: "", tab: "\t", semi: ";", comma: "," }
export type Options = { names: boolean; delimiter: keyof typeof delimiters }

export const sample =
  "10;5;12\n11;6;13\n12;6;14\n12;8;15\n13;7;16\n14;8;16\n14;7;17\n15;18;17\n16;20;19\n12;19;22\n13;21;25\n11;20;\n17;21;\n8;19;"

export function label(text: string) {
  return text
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

function separatorFor(text: string, lang: string) {
  if (/^\uFEFF?sep=/i.test(text)) return undefined
  const lines = text
    .replace(/"[^"]*"/g, "x")
    .split(/[\r\n]+/)
    .filter(Boolean)
  // A single column of decimal commas must stay a single column.
  if (lines.every((line) => line.includes("\t"))) return "\t"
  if (
    lines.every((line) => line.includes(";")) ||
    (new Intl.NumberFormat(lang).format(1.5).includes(",") &&
      !text.includes("\t"))
  )
    return ";"
  return undefined
}

export function analyze(
  text: string,
  lang: string,
  { names, delimiter }: Options
) {
  const empty = { kind: "empty" } as const
  const limit = { kind: "limit" } as const
  if (text.length > 65000) return limit
  if (!text.trim()) return empty
  const records: { cells: string[]; row: number }[] = []
  try {
    const csv = parseCsv(
      text,
      "",
      "utf-8",
      delimiters[delimiter] || separatorFor(text, lang)
    )
    const start = csv.format.directive ? 2 : 1
    for (const [i, cells] of csv.rows.entries()) {
      if (!csv.blankRows?.has(i)) records.push({ cells, row: i + start })
    }
  } catch {
    return { kind: "format" } as const
  }
  if (!records.length) return empty
  const width = records[0]!.cells.length
  if (width > 6 || records.length - Number(names) > 500) return limit
  const headers = names
    ? records.shift()!.cells.map(label)
    : Array.from({ length: width }, (_, i) => String.fromCharCode(65 + i))
  if (!records.length) return empty
  if (
    headers.some((name) => !name || [...name].length > 24) ||
    new Set(headers).size !== width
  )
    return { kind: "labels" } as const
  const columns = headers.map((): number[] => [])
  for (const { cells, row } of records) {
    if (cells.length !== width) return { kind: "shape" } as const
    for (const [i, cell] of cells.entries()) {
      const raw = cell
        .trim()
        .replaceAll("−", "-")
        .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      if (!raw) continue
      const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
      if (
        parsed.kind !== "valid" ||
        !/^[-+]?\d{1,9}(?:\.\d{0,4})?$/.test(parsed.value)
      )
        return { kind: "invalid", row, column: i + 1 } as const
      // Integer ten-thousandths preserve small differences at large offsets.
      columns[i]!.push(Math.round(Number(parsed.value) * 10000) || 0)
    }
  }
  if (columns.some((col) => !col.length)) return empty
  const groups = columns.map((values, i) => summarize(headers[i]!, values))
  return { kind: "valid", groups } as const
}

function summarize(name: string, values: number[]) {
  values.sort((a, b) => a - b)
  const count = values.length
  const min = values[0]!
  const max = values[count - 1]!
  function quantile(p: number) {
    const index = (count - 1) * p
    const lo = values[Math.floor(index)]!
    return lo + (values[Math.ceil(index)]! - lo) * (index % 1)
  }
  const offsets = values.map((v) => v - min)
  const mean = offsets.reduce((a, b) => a + b) / count
  const squares = offsets.reduce((sum, v) => sum + (v - mean) ** 2, 0)
  // Scott's rule in one dimension, with sample standard deviation.
  const base =
    min === max ? 0 : Math.sqrt(squares / (count - 1)) * count ** -0.2
  return {
    name,
    values,
    count,
    min,
    max,
    q1: quantile(0.25),
    median: quantile(0.5),
    q3: quantile(0.75),
    base,
  }
}

export type Group = ReturnType<typeof summarize>
export function density(group: Group, factor: number) {
  const { min, max, values, base } = group
  const bandwidth = base * factor
  if (!bandwidth) return []
  // Sample narrow kernels more closely even when an outlier extends the range.
  const span = max - min
  const steps = Math.max(128, Math.ceil((8 * span) / bandwidth))
  const offsets = values.map((v) => v - min)
  const curve = Array.from({ length: steps + 1 }, (_, i) => {
    const x = (i * span) / steps
    let sum = 0
    for (const value of offsets) {
      const z = (x - value) / bandwidth
      sum += Math.exp(-0.5 * z * z)
    }
    return sum
  })
  // All Gaussian normalization constants cancel at equal peak width.
  const peak = Math.max(...curve)
  return curve.map((n) => n / peak)
}
