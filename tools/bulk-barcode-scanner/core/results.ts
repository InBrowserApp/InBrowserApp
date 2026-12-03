import { writeCsv } from "@workspace/record-csv"

export type Source = { filename: string; page: number | null }
export type Code = { format: string; text: string }

export type Row = Source &
  (
    | { status: "found"; code: Code }
    | { status: "missing" | "failed"; code?: never }
  )

export function scanRows(source: Source, codes: Code[]): Row[] {
  if (!codes.length) return [{ ...source, status: "missing" }]
  return codes.map((code) => ({ ...source, status: "found", code }))
}

export function resultsCsv(rows: Row[]) {
  return (
    "\uFEFF" +
    writeCsv(
      ["filename", "page", "format", "value", "status"],
      rows.map(({ filename, page, code, status }) => [
        filename,
        page ?? "",
        code?.format ?? "",
        code?.text ?? "",
        status,
      ]),
      /^[-=+@\t\r\n]/
    )
  )
}
