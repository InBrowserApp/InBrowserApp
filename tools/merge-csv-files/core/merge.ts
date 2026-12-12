import { readCsvTable, serializeCsvRow } from "@workspace/record-csv/table"

type Table = { name: string; headers: string[]; rows: string[][] }
export type Problem =
  | { kind: "invalid" | "header" }
  | { kind: "wide"; row: number }

export async function readTable(file: File): Promise<Table | Problem> {
  let csv
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    csv = readCsvTable(bytes, file.name)
  } catch {
    return { kind: "invalid" }
  }
  const start = csv.rows.findIndex((_, i) => !csv.blankRows?.has(i))
  if (start < 0) return { kind: "invalid" }
  const headers = csv.rows[start]!.map((cell) => cell.trim())
  if (headers.includes("") || new Set(headers).size !== headers.length) {
    return { kind: "header" }
  }
  const rows: string[][] = []
  for (let i = start + 1; i < csv.rows.length; i++) {
    if (csv.blankRows?.has(i)) continue
    const row = csv.rows[i]!
    if (row.length > headers.length) return { kind: "wide", row: i + 1 }
    rows.push(row)
  }
  return { name: file.name, headers, rows }
}

const previewLimit = 12

export function mergeTables(tables: Table[], includeSource: boolean) {
  const names = new Set(tables.flatMap((table) => table.headers))
  const headers = [...names]
  const missing = tables.some((table) => table.headers.length < headers.length)
  if (includeSource) {
    let name = "source_file"
    for (let suffix = 2; names.has(name); suffix++)
      name = "source_file_" + suffix
    headers.push(name)
  }

  const preview: string[][] = []
  let total = 0
  const parts = ["\uFEFF", serializeCsvRow(headers, ","), "\r\n"]
  for (const table of tables) {
    const positions = new Map(table.headers.map((name, i) => [name, i]))
    const indices = Array.from(names, (name) => positions.get(name) ?? -1)
    for (const row of table.rows) {
      const fields = indices.map((index) => row[index] ?? "")
      if (includeSource) fields.push(table.name)
      if (preview.length < previewLimit) preview.push(fields)
      parts.push(serializeCsvRow(fields, ",") + "\r\n")
      total++
    }
  }
  const output = new Blob(parts, { type: "text/csv;charset=utf-8" })
  return { headers, preview, total, missing, output }
}
