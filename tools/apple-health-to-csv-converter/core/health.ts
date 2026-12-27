import { SaxesParser } from "saxes"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

const headers = [
  "type",
  "value",
  "unit",
  "startDate",
  "endDate",
  "creationDate",
  "sourceName",
  "sourceVersion",
]
type Group = { type: string; total: number; preview: string[][]; body: Blob }
type Batch = Omit<Group, "body"> & {
  rows: string[][]
  parts: Blob[]
  length: number
}
export type Result =
  | { groups: Group[] }
  | { error: "large" | "zip" | "invalid" | "empty" | "error" }
export function csv(groups: Group[]) {
  return new Blob(
    ["\uFEFF", writeCsv(headers, []), ...groups.map((g) => g.body)],
    { type: "text/csv;charset=utf-8" }
  )
}
export function label(type: string) {
  return type.replace(
    /^HK(?:Quantity|Category|Correlation)TypeIdentifier(?=.)/,
    ""
  )
}
function flush(batch: Batch) {
  const [first, ...rows] = batch.rows
  if (!first) return
  batch.parts.push(
    new Blob([
      writeCsv(
        first,
        rows,
        /^(?!-\d+(?:\.\d+)?$)[\s\p{Default_Ignorable_Code_Point}]*[=+@\-\t\r\n＝＋－＠]/u
      ),
    ])
  )
  batch.rows = []
  batch.length = 0
}
function invalid(): never {
  throw new Error("Invalid Apple Health export")
}
export async function convert(file: File): Promise<Result> {
  if (/\.zip$/i.test(file.name)) return { error: "zip" }
  if (file.size > 2 * 1024 ** 3) return { error: "large" }
  const batches = new Map<string, Batch>()
  const parser = new SaxesParser()
  let depth = 0
  let lastTag = 0
  parser.on("doctype", (dtd) => {
    if (!/^\s*HealthData\s*(?:\[|$)/.test(dtd) || dtd.includes("<!ENTITY"))
      invalid()
  })
  parser.on("opentag", ({ name, attributes: a }) => {
    lastTag = parser.position
    depth++
    if ((depth === 1 && name !== "HealthData") || depth > 64) invalid()
    if (depth !== 2 || name !== "Record") return
    const type = a.type
    if (!type?.trim() || !a.startDate || !a.endDate) invalid()
    let batch = batches.get(type)
    if (!batch) {
      if (batches.size >= 1000) throw new RangeError()
      batch = { type, total: 0, preview: [], rows: [], parts: [], length: 0 }
      batches.set(type, batch)
    }
    const row = headers.map((key) => guardCsvDelimiters(a[key] ?? ""))
    batch.total++
    if (batch.preview.length < 10)
      batch.preview.push(
        [
          a.startDate,
          label(type),
          [a.value, a.unit].filter(Boolean).join(" "),
          a.sourceName ?? "",
        ].map((v) => v.slice(0, 200))
      )
    batch.rows.push(row)
    batch.length += row.join("").length
    if (batch.rows.length >= 1024 || batch.length >= 256 * 1024) flush(batch)
  })
  parser.on("closetag", () => {
    depth--
    lastTag = parser.position
  })
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true })
    const step = 256 * 1024
    for (let start = 0; start < file.size; start += step) {
      const chunk = await file.slice(start, start + step).arrayBuffer()
      parser.write(decoder.decode(chunk, { stream: true }))
      // Stop runaway XML tokens before an unterminated attribute can buffer the entire export.
      if (parser.position - lastTag > 4 * 1024 * 1024) invalid()
    }
    parser.write(decoder.decode()).close()
  } catch (error) {
    return { error: error instanceof RangeError ? "large" : "invalid" }
  }
  if (!batches.size) return { error: "empty" }
  const groups = Array.from(batches.values(), (batch) => {
    flush(batch)
    return {
      type: batch.type,
      total: batch.total,
      preview: batch.preview,
      body: new Blob(batch.parts),
    }
  })
  groups.sort((a, b) => label(a.type).localeCompare(label(b.type)))
  return { groups }
}
