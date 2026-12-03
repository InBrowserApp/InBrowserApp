import { columnNames, type RecordRow, type Sheet } from "./table"

export type Side = "original" | "updated"
export type Change = "added" | "removed" | "changed"

export type Issue = {
  kind: "blankKey" | "duplicateKey"
  side: Side
  row: number
  key: string
}
export type Detail = {
  change: Change
  key: string
  column: string
  before: string
  after: string
}
export type Differences = {
  counts: Record<Change | "unchanged", number>
  details: Detail[]
}

function indexRows(sheet: Sheet, keyColumn: number, side: Side) {
  const rows = new Map<string, RecordRow>()
  const issues: Issue[] = []
  const reported = new Set<string>()
  for (const row of sheet.rows) {
    const key = row.cells[keyColumn] ?? ""
    if (!key.trim()) {
      issues.push({ kind: "blankKey", side, row: row.number, key })
      continue
    }
    const existing = rows.get(key)
    if (!existing) {
      rows.set(key, row)
      continue
    }
    if (!reported.has(key)) {
      issues.push({ kind: "duplicateKey", side, row: existing.number, key })
      reported.add(key)
    }
    issues.push({ kind: "duplicateKey", side, row: row.number, key })
  }
  return { rows, issues }
}

function fields(
  original: Sheet,
  updated: Sheet,
  oldKey: number,
  newKey: number
) {
  const columns = new Map<
    string,
    { name: string; before?: number; after?: number }
  >()
  original.columns.forEach(({ id, name }, index) => {
    if (index !== oldKey) columns.set(id, { name, before: index })
  })
  updated.columns.forEach(({ id, name }, index) => {
    if (index === newKey) return
    const field = columns.get(id)
    if (field) field.after = index
    else columns.set(id, { name, after: index })
  })
  const fields = [...columns.values()]
  const names = columnNames(fields)
  return fields.map((field, index) => ({ ...field, name: names[index]! }))
}

export function compareSheets(
  original: Sheet,
  updated: Sheet,
  oldKey: number,
  newKey: number
) {
  const old = indexRows(original, oldKey, "original")
  const next = indexRows(updated, newKey, "updated")
  const issues = [...old.issues, ...next.issues]
  if (issues.length) return { issues }

  const columns = fields(original, updated, oldKey, newKey)
  const counts = { added: 0, removed: 0, changed: 0, unchanged: 0 }
  const details: Detail[] = []

  function compareRecord(
    key: string,
    before: RecordRow | undefined,
    after: RecordRow | undefined
  ) {
    const change = !before ? "added" : !after ? "removed" : "changed"
    const start = details.length
    for (const field of columns) {
      const previous =
        field.before === undefined ? "" : (before?.cells[field.before] ?? "")
      const current =
        field.after === undefined ? "" : (after?.cells[field.after] ?? "")
      if (previous !== current) {
        details.push({
          change,
          key,
          column: field.name,
          before: previous,
          after: current,
        })
      }
    }
    if (details.length === start) {
      if (change === "changed") {
        counts.unchanged++
        return
      }
      details.push({ change, key, column: "", before: "", after: "" })
    }
    counts[change]++
  }

  for (const [key, row] of old.rows) compareRecord(key, row, next.rows.get(key))
  for (const [key, row] of next.rows) {
    if (!old.rows.has(key)) compareRecord(key, undefined, row)
  }
  return { differences: { counts, details } }
}
