export const previewRows = 10
export const defaults = { caption: "", columnHeaders: true, rowHeaders: false }
export type Options = typeof defaults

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
    "<style>table{border-collapse:collapse}th,td{padding:.4em .65em;border:1px solid #aaa;white-space:pre-wrap;overflow-wrap:anywhere;unicode-bidi:plaintext;text-align:start}</style>",
    "</head>",
    "<body>",
    table,
    "</body>",
    "</html>",
  ].join("\n")
}
