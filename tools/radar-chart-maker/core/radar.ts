import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

function label(s: string) {
  return s
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

export function analyze(text: string, lang: string, maximum: number) {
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
    names.length > 3 ||
    names.includes("") ||
    new Set(names).size !== names.length
  )
    return { kind: "header" } as const
  if (
    rows.length < 3 ||
    rows.length > 10 ||
    [xName, ...names].some((s) => Array.from(s).length > 20)
  )
    return { kind: "limit" } as const
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  // Spreadsheet scores are ungrouped. Accept either decimal mark after splitting cells.
  const decimal = format
    .formatToParts(1.5)
    .find((part) => part.type === "decimal")!.value
  const labels: string[] = []
  const series = names.map((name) => ({ name, values: [] as number[] }))
  for (const [i, row] of rows.entries()) {
    const x = label(row[0]!)
    if (Array.from(x).length > 20) return { kind: "limit" } as const
    const invalid = { kind: "invalid", row: i + 2 } as const
    if (!x || labels.includes(x) || row.length !== names.length + 1)
      return invalid
    labels.push(x)
    for (const [j, line] of series.entries()) {
      const parsed = parseDecimalText(
        row[j + 1]!.replace(/[.,]/, decimal),
        lang,
        {
          allowGrouping: false,
        }
      )
      if (
        parsed.kind !== "valid" ||
        !/^[-+]?\d+(?:\.\d{0,4})?$/.test(parsed.value)
      )
        return invalid
      const score = Number(parsed.value)
      if (score < 0 || score > maximum) return invalid
      line.values.push(score)
    }
  }
  return {
    kind: "valid",
    xName,
    labels,
    ticks: [1, 2, 3, 4, 5].map((i) => format.format((i * maximum) / 5)),
    series: series.map(({ name, values }) => ({
      name,
      points: values.map((n) => ({
        text: format.format(n),
        ratio: n / maximum,
      })),
    })),
  } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
