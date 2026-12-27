import { readCell, splitCells } from "./cells"

// One independent sample per column. Keep empty cells in place when
// spreadsheet rows have gaps, but omit them from the observations.
export function parseColumns(text: string, lang: string) {
  if (text.length > 256000) return { error: "limit" } as const
  const columns: string[][] = []
  let n = 0
  for (const [row, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const cells = splitCells(line, 21)
    if (cells.length > 20) return { error: "limit" } as const
    for (const [column, cell] of cells.entries()) {
      const sample = (columns[column] ??= [])
      const raw = cell.trim()
      if (!raw) continue
      if (raw.length > 32 || ++n > 10000) return { error: "limit" } as const
      const value = readCell(raw, lang)
      if (value === null)
        return { error: "invalid", row: row + 1, column: column + 1 } as const
      sample.push(value)
    }
  }
  if (!n) return { error: "empty" } as const
  if (columns.length < 2) return { error: "few" } as const
  const short = columns.findIndex((values) => values.length < 2)
  if (short !== -1)
    return {
      error: "few",
      column: short + 1,
      count: columns[short]!.length,
    } as const
  return { columns, n }
}
