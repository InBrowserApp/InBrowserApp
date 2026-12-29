import Papa from "papaparse"

export type TableRequest = { source: string; index: number }
export type TableResult<E extends string = never> = {
  labels: string[]
  error?: "large" | "grid" | "none" | E
  data?: ReturnType<typeof csvPreview>
}

export function csvPreview(rows: string[][]) {
  let escaped = false
  const records = rows.map((row) =>
    row.map((value) => {
      if (
        /^[\p{Default_Ignorable_Code_Point}\s]*[=+@\-＝＋＠－]/u.test(value) &&
        !/^-[0-9]+(?:[.,][0-9]+)?$/.test(value)
      ) {
        escaped = true
        return "'" + value
      }
      return value
    })
  )
  return {
    csv: Papa.unparse(records, { quotes: true }),
    preview: records.slice(0, 10),
    rows: records.length,
    columns: records[0]!.length,
    protected: escaped,
  }
}

// A spreadsheet using a different delimiter can split inside quoted CSV fields.
export const guardCsvDelimiters = (value: string) =>
  value.replace(
    /([;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )

export type HistoryCsvResult =
  | { error: "large" | "invalid" | "error" | "empty" }
  | { total: number; sites: number; preview: string[][]; file: Blob }

export function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}
