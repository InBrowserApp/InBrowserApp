import { readRisRecords } from "@workspace/record-csv/ris"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Result =
  | { error: "large" | "invalid" | "error" }
  | { total: number; columns: number; preview: string[][]; file: Blob }
function cell(value: string | string[] | undefined) {
  return Array.isArray(value) ? value.join(" | ") : (value ?? "")
}
export async function convert(file: File): Promise<Result> {
  if (file.size > 10 * 1024 * 1024) return { error: "large" }
  let text: string
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  const tags = new Set<string>()
  const authors: string[][] = []
  const previewLimit = 10
  let records
  try {
    records = readRisRecords(text, (index, tag, value) => {
      tags.add(tag)
      if (index < previewLimit && value && (tag === "A1" || tag === "AU")) {
        authors[index] ??= []
        authors[index].push(value)
      }
    })
  } catch {
    return { error: "invalid" }
  }
  if (!records.length) return { error: "invalid" }
  if (tags.size * records.length > 1000000) return { error: "large" }
  const headers = [...tags]
  const csv = writeCsv(
    headers,
    records.map((r) => headers.map((tag) => guardCsvDelimiters(cell(r[tag])))),
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
  return {
    total: records.length,
    columns: headers.length,
    preview: records
      .slice(0, previewLimit)
      .map((r, index) =>
        [
          r.TY,
          cell(r.TI ?? r.T1),
          cell(authors[index]),
          cell(r.PY ?? r.DA ?? r.Y1),
        ].map((value) =>
          value.length > 512
            ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
            : value
        )
      ),
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
