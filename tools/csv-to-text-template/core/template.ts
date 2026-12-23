import { parseCsv } from "@workspace/record-csv/table"
export const limit = 256 * 1024
export const separators = {
  auto: "",
  comma: ",",
  semicolon: ";",
  tab: "\t",
  pipe: "|",
}
export const breaks = { blank: "\n\n", line: "\n", none: "" }
type Table = { names: string[]; rows: string[][]; delimiter: string }

export function read(source: string, delimiter: string) {
  if (!source) return null
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  try {
    const parsed = parseCsv(source, "", "utf-8", delimiter || undefined)
    const [first, ...rows] = parsed.rows.filter(
      (_, i) => !parsed.blankRows?.has(i)
    )
    if (!first) return null
    if (first.length > 100 || first.length * (rows.length + 1) > 50000)
      return { error: "large" } as const
    const names = first.map((s) => s.trim())
    if (
      names.some((s) => !s || s.length > 80 || /[{}\r\n]/.test(s)) ||
      new Set(names).size !== names.length
    )
      return { error: "headers" } as const
    if (!rows.length) return { error: "onlyHeader" } as const
    const index = rows.findIndex((row) => row.length !== names.length)
    if (index >= 0) return { error: "uneven", row: index + 2 } as const
    if (!delimiter && !parsed.format.directive && !source.includes('"')) {
      const ambiguous = Object.values(separators).some((sep) => {
        if (!sep || sep === parsed.format.delimiter) return false
        const width = first.join("").split(sep).length
        return (
          width > 1 &&
          rows.every((row) => row.join("").split(sep).length === width)
        )
      })
      if (ambiguous) return { error: "ambiguous" } as const
    }
    return { names, rows, delimiter: parsed.format.delimiter }
  } catch {
    return { error: "invalid" } as const
  }
}

export function merge(table: Table, template: string, separator: string) {
  if (!template) return null
  if (template.length > 4000) return { error: "long" } as const
  // Compile once. Values are inserted literally, never as patterns or further placeholders.
  const parts: (string | number)[] = []
  let offset = 0
  for (const match of template.matchAll(/{{([^{}\r\n]*)}}/g)) {
    const literal = template.slice(offset, match.index)
    const key = match[1]!.trim()
    if (!key || /[{}]/.test(literal)) return { error: "syntax" } as const
    const column = table.names.indexOf(key)
    if (column < 0) return { error: "unknown", field: key } as const
    if (literal) parts.push(literal)
    parts.push(column)
    offset = match.index + match[0].length
  }
  const tail = template.slice(offset)
  if (!parts.length || /[{}]/.test(tail)) return { error: "syntax" } as const
  if (tail) parts.push(tail)
  // Count a repeated column once, before allocating any output strings.
  const totals = table.names.map((_, i) =>
    table.rows.reduce((sum, row) => sum + row[i]!.length, 0)
  )
  let size = separator.length * (table.rows.length - 1)
  for (const part of parts) {
    size +=
      typeof part === "string" ? part.length * table.rows.length : totals[part]!
  }
  if (size > 2 * 1024 * 1024) return { error: "big" } as const
  const blocks = table.rows.map((row) => {
    let block = ""
    for (const part of parts)
      block += typeof part === "string" ? part : row[part]!
    return block
  })
  return { text: blocks.join(separator) }
}
