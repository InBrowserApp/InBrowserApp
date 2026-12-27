import { parseCsv } from "@workspace/record-csv/table"
export const limit = 256 * 1024
export function parseCards(source: string, header: boolean) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source.trim()) return null
  let records: string[][]
  try {
    // Spreadsheet cells can contain commas. Quoted data and sep= directives
    // use the shared reader's explicit delimiter detection.
    const tabs = source.includes("\t") && !source.includes('"')
    const { rows, blankRows } = parseCsv(source, tabs ? "cards.tsv" : "")
    records = rows.filter((_, i) => !blankRows?.has(i))
  } catch {
    return { error: "invalid" } as const
  }
  const cards = header ? records.slice(1) : records
  if (!cards.length) return null
  if (cards.length > 5000) return { error: "large" } as const
  for (const [i, row] of cards.entries()) {
    if (
      row.length !== 2 ||
      row.some(
        (s) =>
          !s.replace(/\p{Cf}/gu, "").trim() ||
          /[\p{Cc}]/u.test(s.replace(/[\n\r\t]/g, ""))
      )
    ) {
      return { error: "pair", record: i + (header ? 2 : 1) } as const
    }
  }
  return { cards }
}
