import { parse, stringify } from "lossless-json"
import { fields, isRecord } from "@tool/json-to-excel-converter/fields"
export const limit = 64 * 1024

function line(cells: string[]) {
  const values = cells.map((value) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/[\\`*_[\]~|]/g, "\\$&")
      // GFM autolinks would include Markdown escapes in the URL itself.
      .replace(/\b(https?|ftp):(?=\/\/)/gi, "$1&#58;")
      .replace(/\b(www)\./gi, "$1&#46;")
      .replace(/^ | $/g, "&#32;")
      .replace(/\t/g, "&#9;")
      .replace(/\r\n?|\n/g, "<br>")
  )
  return "| " + values.join(" | ") + " |"
}

export function convert(text: string, expand: boolean) {
  if (text.length > limit || new TextEncoder().encode(text).length > limit)
    return { error: "large" } as const
  if (!text.trim()) return null
  try {
    const input = parse(text.trim())
    if (!Array.isArray(input) || !input.length || !input.every(isRecord))
      return { error: "invalidRecords" } as const
    const columns = new Map<string, number>()
    const records: string[][] = []
    for (const record of input) {
      const cells: string[] = []
      for (const [key, value] of fields(record, expand)) {
        if (!columns.has(key)) columns.set(key, columns.size)
        if (columns.size > 50 || columns.size * input.length > 2000)
          return { error: "large" } as const
        cells[columns.get(key)!] =
          typeof value === "string" ? value : stringify(value)!
      }
      records.push(cells)
    }
    if (!columns.size) return { error: "noColumns" } as const
    const header = [...columns.keys()]
    const rows = records.map((cells) => header.map((_, i) => cells[i] ?? ""))
    const markdown = [
      line(header),
      line(header.map(() => "---")),
      ...rows.map(line),
    ].join("\n")
    return { header, rows, markdown }
  } catch {
    return { error: "invalidJson" } as const
  }
}
