import { maxBytes, tooLarge } from "./limits"
import { serializeCsvRow } from "@workspace/record-csv/table"

export type Request = { source: string | File; widths: string; trim: boolean }
export type Result =
  | {
      kind: "success"
      text: string
      rows: number
      columns: number
      short: number
      warning: boolean
    }
  | { kind: "tabs" | "overflow"; line: number }
  | { kind: "layout" | "limit" | "noData" | "invalid" | "error" }

export async function convert({
  source,
  widths,
  trim,
}: Request): Promise<Result> {
  const fields = widths.split(",", 101).map((w) => w.trim())
  const columns = fields.length
  const rest = fields.at(-1) === "*"
  if (rest) fields.pop()
  if (
    columns < 2 ||
    columns > 100 ||
    fields.some(
      (field) =>
        !/^\d+$/.test(field) ||
        !Number.isSafeInteger(Number(field)) ||
        Number(field) === 0
    )
  )
    return { kind: "layout" }
  const sizes = fields.map(Number)
  let text: string
  if (typeof source === "string") {
    if (tooLarge(source)) return { kind: "limit" }
    text = source.replace(/^\uFEFF/, "")
  } else {
    if (source.size > maxBytes) return { kind: "limit" }
    const bytes = await source.arrayBuffer()
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    } catch {
      return { kind: "invalid" }
    }
  }
  if (text.includes("\0")) return { kind: "invalid" }
  let line = 0,
    short = 0
  let warning = false
  const records: string[] = []
  for (const [, row] of text.matchAll(/([^\r\n]*)(?:\r\n?|\n|$)/g)) {
    line++
    if (!row) continue
    if (row.includes("\t")) return { kind: "tabs", line }
    if ((records.length + 1) * columns > 500000) return { kind: "limit" }
    const chars = Array.from(row)
    let position = 0
    const cells = sizes.map((size) => {
      const start = position
      position += size
      return chars.slice(start, position).join("")
    })
    if (rest) cells.push(chars.slice(position).join(""))
    else if (position < chars.length) return { kind: "overflow", line }
    if (position > chars.length) short++
    warning ||= cells.some((cell) => /^\s*[=+@\-＝＋＠－]/u.test(cell))
    records.push(
      serializeCsvRow(trim ? cells.map((cell) => cell.trim()) : cells, ",")
    )
  }
  if (!records.length) return { kind: "noData" }
  return {
    kind: "success",
    text: records.join("\r\n"),
    rows: records.length,
    columns,
    short,
    warning,
  }
}
