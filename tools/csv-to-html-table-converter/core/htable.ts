import { parseCsv } from "@workspace/record-csv/table"

export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
export const limit = 64 * 1024
export const previewRows = 10
export function overLimit(text: string) {
  return text.length > limit || new TextEncoder().encode(text).length > limit
}
export const defaults = { caption: "", columnHeaders: true, rowHeaders: false }
export type Options = typeof defaults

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

function escape(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}
export function scope(row: number, column: number, options: Options) {
  if (row === 0 && options.columnHeaders) return "col"
  if (column === 0 && options.rowHeaders) return "row"
  return undefined
}

export function format(records: string[][], options: Options) {
  const lines = ["<table>"]
  if (options.caption)
    lines.push("  <caption>" + escape(options.caption) + "</caption>")
  function row(cells: string[], r: number) {
    lines.push("    <tr>")
    cells.forEach((text, c) => {
      const header = scope(r, c, options)
      const value = escape(text).replace(/\r\n?|\n/g, "<br>")
      lines.push(
        header
          ? '      <th scope="' + header + '">' + value + "</th>"
          : "      <td>" + value + "</td>"
      )
    })
    lines.push("    </tr>")
  }
  if (options.columnHeaders) {
    lines.push("  <thead>")
    row(records[0]!, 0)
    lines.push("  </thead>")
  }
  lines.push("  <tbody>")
  for (let r = options.columnHeaders ? 1 : 0; r < records.length; r++)
    row(records[r]!, r)
  lines.push("  </tbody>", "</table>")
  return lines.join("\n")
}

export function documentHtml(table: string, caption: string, lang: string) {
  return [
    "<!doctype html>",
    '<html lang="' + escape(lang).replaceAll('"', "&quot;") + '">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>" + escape(caption || "CSV") + "</title>",
    "</head>",
    "<body>",
    table,
    "</body>",
    "</html>",
  ].join("\n")
}
