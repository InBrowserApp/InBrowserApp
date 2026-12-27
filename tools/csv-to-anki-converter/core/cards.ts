import { parseCsv } from "@workspace/record-csv/table"
import { normalizeCsvRecordEndings } from "@workspace/record-csv/record-endings"
export const limit = 256 * 1024
function read(source: string, fileName: string) {
  if (/^\uFEFF?sep=[,;\t|][\r\n]/i.test(source) || /\.tsv$/i.test(fileName))
    return parseCsv(source, fileName)
  // For pasted spreadsheet cells, a tab takes precedence over commas in
  // the text unless a quoted CSV field establishes the comma boundary.
  const tabs =
    source.includes("\t") &&
    !/\.csv$/i.test(fileName) &&
    normalizeCsvRecordEndings(source, [",", "\t"]).quotedDelimiter !== ","
  return parseCsv(source, fileName, "utf-8", tabs ? "\t" : ",")
}
export function parseCards(source: string, header: boolean, fileName = "") {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source.trim()) return null
  let records: string[][]
  try {
    const { rows, blankRows } = read(source, fileName)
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
