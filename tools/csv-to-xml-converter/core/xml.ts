import { readRecords } from "@workspace/record-csv/records"
export { separators } from "@workspace/record-csv/separators"

export const limit = 256 * 1024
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

export function read(
  source: string,
  delimiter: string
):
  | ReturnType<typeof readRecords>
  | {
      error: "characters" | "large"
      records?: never
      columns?: never
      delimiter?: never
    } {
  if (!source) return null
  if (source.length > limit || encoder.encode(source).length > limit)
    return { error: "large" } as const
  if (/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/u.test(source))
    return { error: "characters" } as const
  return readRecords(source, delimiter, 50000)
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
