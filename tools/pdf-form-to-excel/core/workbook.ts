import type { WorkbookRow } from "../types"

export function formColumns(rows: WorkbookRow[], sourceLabel: string) {
  const fields = new Set<string>()
  for (const row of rows) {
    for (const field of row.fields.keys()) fields.add(field)
  }
  let source = sourceLabel
  for (let suffix = 2; fields.has(source); suffix++) {
    source = `${sourceLabel} (${suffix})`
  }
  return { source, fields: [...fields] }
}

export function fitsExcel(
  rows: WorkbookRow[],
  { fields, source }: ReturnType<typeof formColumns>
) {
  if (rows.length >= 1_048_576 || fields.length >= 16_384) return false
  const fitsCell = (value: string) => value.length <= 32_767
  return (
    fitsCell(source) &&
    fields.every(fitsCell) &&
    rows.every((row) => {
      if (!fitsCell(row.name)) return false
      for (const value of row.fields.values()) {
        if (typeof value === "string" && !fitsCell(value)) return false
      }
      return true
    })
  )
}

export async function exportWorkbook(
  rows: WorkbookRow[],
  { fields, source }: ReturnType<typeof formColumns>
) {
  const { utils, write } = await import("xlsx")
  const sheet = utils.aoa_to_sheet([
    [source, ...fields],
    ...rows.map((row) => [
      row.name,
      ...fields.map((key) => row.fields.get(key)),
    ]),
  ])
  const workbook = utils.book_new()
  utils.book_append_sheet(workbook, sheet, "Responses")
  return new Blob(
    [write(workbook, { type: "array", bookType: "xlsx", compression: true })],
    {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
  )
}
