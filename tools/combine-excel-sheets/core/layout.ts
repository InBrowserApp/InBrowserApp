export type Sheet = {
  name: string
  headers: string[]
  rows: number
  sample: Map<string, string>
  issue?: "missing" | "empty" | "header" | "merged"
}

export function layout(sheets: Sheet[], source: boolean) {
  const names = new Set(sheets.flatMap((s) => s.headers))
  const rows = sheets.reduce((n, s) => n + s.rows, 0)
  const headers = [...names]
  if (source) {
    let title = "source_sheet"
    let i = 1
    while (names.has(title)) title = "source_sheet_" + ++i
    headers.unshift(title)
  }
  // Bound the output rectangle, even if many source columns are sparse.
  const limit =
    rows >= 1048576 ||
    headers.length > 16384 ||
    (rows + 1) * headers.length > 5_000_000
  return { headers, rows, limit }
}
