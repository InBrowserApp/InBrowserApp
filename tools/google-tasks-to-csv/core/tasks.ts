import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"
import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"

export type Result =
  | { error: "error" | "large" | "expanded" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

const header = [
  "Task",
  "List",
  "Parent task",
  "Status",
  "Due",
  "Scheduled start",
  "Notes",
  "Completed",
  "Updated",
  "Task ID",
  "Parent ID",
  "List ID",
  "Deleted",
  "Hidden",
]
const text = (value: unknown) => (typeof value === "string" ? value : "")
const flag = (value: unknown) =>
  typeof value === "boolean" ? String(value) : ""

function scheduled(entries: unknown) {
  if (!Array.isArray(entries)) return ""
  let first = ""
  for (const entry of entries) {
    const start = text(entry?.start)
    if (!start) continue
    if (entry.current === true) return start
    first ||= start
  }
  return first
}

export async function convert(files: File[]): Promise<Result> {
  const [file] = files
  if (!file || files.length !== 1 || !/\.json$/i.test(file.name))
    return { error: "error" }
  if (file.size > 32 * 1024 * 1024) return { error: "large" }
  const source = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  if (exceedsJsonLimits(source, 1_000_000)) return { error: "large" }
  const data = JSON.parse(source)
  if (
    !Array.isArray(data?.items) ||
    (data.kind && data.kind !== "tasks#taskLists")
  )
    return { error: "error" }
  const rows: string[][] = []
  let count = 0
  let remaining = 16 * 1024 * 1024
  for (const list of data.items) {
    if (list?.kind === "tasks#tasks" && list.items === undefined) continue
    if (!Array.isArray(list?.items)) return { error: "error" }
    count += list.items.length
    if (count > 50000) return { error: "large" }
    // IDs are local to a list. Don't guess between duplicate parents.
    const parents = new Map<string, string>()
    for (const task of list.items) {
      const id = text(task?.id)
      if (id) parents.set(id, parents.has(id) ? "" : text(task.title))
    }
    for (const task of list.items) {
      const title = text(task?.title)
      const notes = text(task?.notes)
      const id = text(task?.id)
      if (!title.trim() && !notes.trim() && !id.trim()) continue
      const parent = text(task.parent)
      const row = [
        title,
        text(list.title),
        parents.get(parent) ?? "",
        text(task.status),
        text(task.due),
        scheduled(task.scheduled_time),
        notes,
        text(task.completed),
        text(task.updated),
        id,
        parent,
        text(list.id),
        flag(task.deleted),
        flag(task.hidden),
      ]
      // Repeated list or parent names can expand a compact input dramatically.
      for (const cell of row) remaining -= cell.length + 2
      if (remaining < 0) return { error: "expanded" }
      rows.push(row.map(guardCsvDelimiters))
    }
  }
  const skipped = count - rows.length
  if (!rows.length) return { error: "empty", skipped }
  const result = csvPreview(rows)
  return {
    total: rows.length,
    skipped,
    preview: result.preview.map((row) => [
      ...row.slice(0, 3).map(previewCell),
      row[header.indexOf("Deleted")] === "true"
        ? "deleted"
        : previewCell(row[3]!),
    ]),
    file: new Blob(["\uFEFF", header.join(","), "\r\n", result.csv, "\r\n"], {
      type: "text/csv;charset=utf-8",
    }),
  }
}
