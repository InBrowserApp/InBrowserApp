import { SaxesParser } from "saxes"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

import { headers, label, type Result, type Group } from "./csv"
type Batch = Omit<Group, "body"> & {
  rows: string[][]
  parts: Blob[]
}
function flush(batch: Batch) {
  if (!batch.rows.length) return
  const [first, ...rows] = batch.rows
  batch.parts.push(
    new Blob([
      writeCsv(
        first!,
        rows,
        /^(?!-\d+(?:\.\d+)?$)[\s\p{Default_Ignorable_Code_Point}]*[=+@\-\t\r\n＝＋－＠]/u
      ),
    ])
  )
  batch.rows = []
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
      batch = {
        type: structuredClone(type),
        total: 0,
        preview: [],
        rows: [],
        parts: [],
      }
      batches.set(batch.type, batch)
    }
    const row = headers.map((key) => guardCsvDelimiters(a[key] ?? ""))
    batch.total++
    if (batch.preview.length < 10)
      batch.preview.push(
        structuredClone(
          [
            a.startDate,
            label(type),
            [a.value, a.unit].filter(Boolean).join(" "),
            a.sourceName ?? "",
          ].map((v) =>
            v.length > 200
              ? v.slice(0, 199).replace(/[\uD800-\uDBFF]$/, "") + "…"
              : v
          )
        )
      )
    batch.rows.push(row)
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
      // Sparse record types can otherwise retain entire input chunks through sliced strings.
      for (const batch of batches.values()) flush(batch)
      // Stop runaway XML tokens before an unterminated attribute can buffer the entire export.
      if (parser.position - lastTag > 4 * 1024 * 1024) invalid()
    }
    parser.write(decoder.decode()).close()
  } catch (error) {
    return { error: error instanceof RangeError ? "large" : "invalid" }
  }
  if (!batches.size) return { error: "empty" }
  const groups = Array.from(batches.values(), (batch) => {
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
