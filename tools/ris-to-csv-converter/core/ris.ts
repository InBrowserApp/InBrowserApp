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
  let records
  try {
    records = readRisRecords(text)
  } catch {
    return { error: "invalid" }
  }
  if (!records.length) return { error: "invalid" }
  const tags = new Set<string>()
  for (const record of records) {
    for (const tag of Object.keys(record)) tags.add(tag)
    if (tags.size * records.length > 1000000) return { error: "large" }
  }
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
      .slice(0, 10)
      .map((r) =>
        [
          r.TY,
          cell(r.TI ?? r.T1),
          cell(r.AU ?? r.A1),
          cell(r.PY ?? r.Y1 ?? r.DA),
        ].map((value) =>
          value.length > 512
            ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
            : value
        )
      ),
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
