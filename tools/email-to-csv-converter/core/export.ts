import { openEmail, failure, type Failure } from "@workspace/email"
import { writeCsv } from "@workspace/record-csv"
import type english from "../messages/en.json"
export type Messages = typeof english
const columns = [
  "filename",
  "date",
  "from",
  "to",
  "cc",
  "subject",
  "count",
  "names",
  "note",
] as const
type Row = Record<(typeof columns)[number], string | number>
export type Batch = {
  rows: Row[]
  skipped: { name: string; reason: Failure }[]
}

export async function collect(
  files: File[],
  signal: AbortSignal,
  m: Messages,
  progress: (index: number) => void
) {
  const batch: Batch = { rows: [], skipped: [] }
  for (const [index, file] of files.entries()) {
    signal.throwIfAborted()
    progress(index + 1)
    try {
      if (!/\.(eml|emlx|msg)$/i.test(file.name)) throw new Error("unsupported")
      const { date, from, to, cc, subject, attachments, notices } =
        await openEmail(file, signal)
      if (!(date || from || to || cc || subject)) throw new Error("invalid")
      batch.rows.push({
        filename: file.name,
        date,
        from,
        to,
        cc,
        subject,
        count: attachments.length,
        names: attachments
          .map((a) => a.name)
          .filter(Boolean)
          .join("; "),
        note: notices.some(
          (n) =>
            n === "partial" || n === "attachmentError" || n === "invalidDate"
        )
          ? m.partial
          : "",
      })
    } catch (error) {
      signal.throwIfAborted()
      batch.skipped.push({ name: file.name, reason: failure(error) })
    }
  }
  return batch
}
export function csvFile(rows: Row[], m: Messages) {
  // A spreadsheet may interpret semicolons or tabs as additional delimiters.
  const guard = (cell: string | number) =>
    typeof cell === "number"
      ? cell
      : cell.replace(
          /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
          "$1'"
        )
  const text = writeCsv(
    columns.map((k) => m[k]),
    rows.map((row) => columns.map((k) => guard(row[k])))
  )
  return new Blob(["\uFEFF", text], { type: "text/csv;charset=utf-8" })
}
