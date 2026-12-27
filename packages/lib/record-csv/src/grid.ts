import { parseCsv } from "./table"

export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
export const limit = 64 * 1024
export function overLimit(text: string) {
  return text.length > limit || new TextEncoder().encode(text).length > limit
}
// A spreadsheet range may contain more decimal commas than tabs. Let the
// shared parser resolve quoted field boundaries and explicit sep= directives.
function read(text: string, delimiter: string) {
  if (!delimiter && text.includes("\t") && !text.includes('"')) {
    const tsv = parseCsv(text, "paste.tsv")
    const rows = tsv.rows.filter((_, i) => !tsv.blankRows?.has(i))
    const width = rows[0]?.length
    if (width && width > 1 && rows.every((row) => row.length === width))
      return tsv
  }
  return parseCsv(text, "", "utf-8", delimiter || undefined)
}

export function parse(text: string, delimiter: string) {
  if (overLimit(text)) return { error: "large" } as const
  if (!text.trim() && !text.includes("\t")) return null
  try {
    const { rows, blankRows, format } = read(text, delimiter)
    const records = rows.filter((_, i) => !blankRows?.has(i))
    if (!records.length) return null
    const width = records[0]!.length
    if (width > 50 || width * records.length > 2000)
      return { error: "large" } as const
    const uneven = records.findIndex((row) => row.length !== width)
    if (uneven !== -1) return { error: "uneven", row: uneven + 1 } as const
    return { records, width, delimiter: format.delimiter } as const
  } catch {
    return { error: "invalid" } as const
  }
}
