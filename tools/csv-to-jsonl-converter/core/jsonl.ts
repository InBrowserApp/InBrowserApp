import { readRecords } from "@workspace/record-csv/records"
import { limit } from "../limit"
const encoder = new TextEncoder()
const literal =
  /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)$/

export function convert(
  source: string,
  delimiter: string,
  header: boolean,
  infer: boolean
) {
  if (encoder.encode(source).length > limit) return { error: "large" } as const
  const table = readRecords(source, delimiter, 200000)
  if (!table || table.error) return table
  const { records, columns, delimiter: used } = table
  const first = records[0]!
  if (header) {
    if (records.length === 1)
      return { error: "onlyHeader", delimiter: used } as const
    if (first.some((key) => !key.trim()) || new Set(first).size !== columns)
      return { error: "keys", delimiter: used } as const
  }

  // Serialize fields in source order, without coercing long numbers or special keys.
  const keys = header ? first : first.map((_, i) => "column" + (i + 1))
  const names = keys.map((key) => JSON.stringify(key) + ":")
  const lines: string[] = []
  let bytes = 0
  for (let i = Number(header); i < records.length; i++) {
    const fields = records[i]!.map(
      (cell, j) =>
        names[j]! + (infer && literal.test(cell) ? cell : JSON.stringify(cell))
    )
    const line = "{" + fields.join(",") + "}\n"
    // A long header is repeated for every record.
    bytes += encoder.encode(line).length
    if (bytes > 8 * limit) return { error: "big", delimiter: used } as const
    lines.push(line)
  }
  return { text: lines.join(""), rows: lines.length, columns, delimiter: used }
}
