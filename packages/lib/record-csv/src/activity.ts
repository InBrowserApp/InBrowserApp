export type ActivitySample<Key extends string> = Partial<
  Record<Key, number | string | undefined>
>
type Export<Key extends string> = { columns: Key[]; file: Blob }
export type ActivityCsvResult<Key extends string> =
  | {
      count: number
      preview: ActivitySample<Key>[]
      basic?: Export<Key>
      gps?: Export<Key>
    }
  | "empty"
  | "invalid"
  | "limit"
function csv<Key extends string>(
  headers: Record<Key, string>,
  rows: ActivitySample<Key>[],
  columns: Key[]
): Export<Key> {
  // Only fixed headers, ISO dates and finite numeric measurements are exported.
  const lines = rows.map((row) => columns.map((key) => row[key]).join(","))
  return {
    columns,
    file: new Blob(
      [
        "\uFEFF",
        columns.map((key) => headers[key]).join(","),
        "\r\n",
        lines.join("\r\n"),
        "\r\n",
      ],
      { type: "text/csv;charset=utf-8" }
    ),
  }
}

export function activityCsv<Key extends string>(
  rows: ActivitySample<Key>[],
  headers: Record<Key, string>,
  indices: readonly Key[]
): ActivityCsvResult<Key> {
  const columns = (Object.keys(headers) as Key[]).filter((k) =>
    rows.some((r) => r[k] !== undefined)
  )
  const hasData = (keys: Key[]) => keys.some((k) => !indices.includes(k))
  if (!hasData(columns)) return "empty"
  const basic = columns.filter((k) => k !== "latitude" && k !== "longitude")
  return {
    count: rows.length,
    preview: rows.slice(0, 8),
    basic: hasData(basic) ? csv(headers, rows, basic) : undefined,
    gps:
      columns.length > basic.length ? csv(headers, rows, columns) : undefined,
  }
}
