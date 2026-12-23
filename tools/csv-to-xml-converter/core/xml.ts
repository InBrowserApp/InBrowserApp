import { parseCsv } from "@workspace/record-csv/table"

export const limit = 256 * 1024
export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
const encoder = new TextEncoder()

// Limit names to a simple subset of XML 1.0 without namespace prefixes.
// A few Unicode letters fall outside the XML NameStartChar ranges.
export function validName(name: string) {
  return (
    /^[\p{L}_][\p{L}\p{Nd}_.-]{0,63}$/u.test(name) &&
    !/^xml/i.test(name) &&
    !/[\u00aa\u00b5\u00ba]/u.test(name)
  )
}

export function read(source: string, delimiter: string) {
  if (!source) return null
  if (source.length > limit || encoder.encode(source).length > limit)
    return { error: "large" } as const
  if (/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/u.test(source))
    return { error: "characters" } as const
  try {
    const { rows, blankRows, format } = parseCsv(
      source,
      "",
      "utf-8",
      delimiter || undefined
    )
    const records = rows.filter((_, i) => !blankRows?.has(i))
    if (!records.length) return null
    const columns = records[0]!.length
    if (columns > 100 || columns * records.length > 50000)
      return { error: "large" } as const
    const mismatch = records.findIndex((row) => row.length !== columns)
    if (mismatch !== -1) return { error: "uneven", row: mismatch + 1 } as const
    if (
      !delimiter &&
      !format.directive &&
      !source.includes('"') &&
      records.length > 1 &&
      columns > 1
    ) {
      for (const candidate of [",", ";", "|", "\t"]) {
        if (candidate === format.delimiter) continue
        const width = records[0]!.join("").split(candidate).length
        if (
          width > 1 &&
          records.every((row) => row.join("").split(candidate).length === width)
        )
          return { error: "ambiguous" } as const
      }
    }
    return { records, columns, delimiter: format.delimiter } as const
  } catch {
    return { error: "invalid" } as const
  }
}

function escapeText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\r", "&#13;")
}
function attribute(value: string) {
  return escapeText(value)
    .replaceAll('"', "&quot;")
    .replaceAll("\t", "&#9;")
    .replaceAll("\n", "&#10;")
}

export function convert(
  records: string[][],
  header: boolean,
  root: string,
  row: string
) {
  const names = header
    ? records[0]!
    : records[0]!.map((_, i) => "column" + (i + 1))
  const fallback =
    !names.every(validName) || new Set(names).size !== names.length
  const tags = names.map((name) =>
    fallback
      ? (['<field name="' + attribute(name) + '">', "</field>"] as const)
      : (["<" + name + ">", "</" + name + ">"] as const)
  )
  const start = '<?xml version="1.0" encoding="UTF-8"?>\n<' + root + ">\n"
  const end = "</" + root + ">\n"
  const chunks = [start]
  // Long headers repeat on every row. Bound expansion before joining the document.
  let bytes = encoder.encode(start + end).length
  for (let i = header ? 1 : 0; i < records.length; i++) {
    let line = "  <" + row + ">\n"
    for (const [j, value] of records[i]!.entries()) {
      const [open, close] = tags[j]!
      line += "    " + open + escapeText(value) + close + "\n"
    }
    line += "  </" + row + ">\n"
    bytes += encoder.encode(line).length
    if (bytes > 2 * 1024 * 1024) return null
    chunks.push(line)
  }
  chunks.push(end)
  return { text: chunks.join(""), fallback }
}
