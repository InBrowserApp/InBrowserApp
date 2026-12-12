import { readCsvTable, serializeCsvRow } from "@workspace/record-csv/table"

type Table = { name: string; headers: string[]; rows: string[][] }
export type Problem =
  | { kind: "invalid" | "header" }
  | { kind: "wide"; row: number }

export async function readTable(file: File): Promise<Table | Problem> {
  let records: string[][]
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    records = readCsvTable(bytes, file.name, { skipBlankLines: true }).rows
  } catch {
    return { kind: "invalid" }
  }
  const headers = records.shift()!.map((cell) => cell.trim())
  if (headers.includes("") || new Set(headers).size !== headers.length) {
    return { kind: "header" }
  }
  const wide = records.findIndex((row) => row.length > headers.length)
  if (wide >= 0) return { kind: "wide", row: wide + 2 }
  return { name: file.name, headers, rows: records }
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
