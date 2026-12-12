import {
  encodeCsv,
  readCsvTable,
  serializeCsvRow,
} from "@workspace/record-csv/table"

export type SplitMode = "rows" | "bytes"
export type SplitError =
  | { kind: "invalidLimit" | "invalidSize" | "noRows" | "invalidCsv" }
  | { kind: "tooLarge"; row: number; bytes: number }

type Split = {
  files: File[]
  totalRows: number
  zipName: string
}

export function splitCsv(
  bytes: Uint8Array,
  filename: string,
  limit: number,
  mode: SplitMode = "rows"
): Split | SplitError {
  const bySize = mode === "bytes"
  if (!Number.isSafeInteger(limit) || limit < 1)
    return { kind: bySize ? "invalidSize" : "invalidLimit" }
  let csv: ReturnType<typeof readCsvTable>
  try {
    csv = readCsvTable(bytes, filename)
  } catch (error) {
    return {
      kind: (error as Error).message === "empty" ? "noRows" : "invalidCsv",
    }
  }

  const { rows, format } = csv
  const totalRows = rows.length - 1
  if (totalRows < 1) return { kind: "noRows" }
  const { delimiter, linebreak, finalLinebreak, directive } = format
  const header = directive + serializeCsvRow(rows[0]!, delimiter)
  const ending = finalLinebreak ? linebreak : ""
  const fixed = bySize ? encodeCsv(header + ending, format).byteLength : 0
  const utf8 = new TextEncoder()
  const parts: Uint8Array<ArrayBuffer>[] = []
  let lines = [header]
  let used = fixed
  function finish() {
    parts.push(encodeCsv(lines.join(linebreak) + ending, format))
    lines = [header]
    used = fixed
  }
  for (let i = 1; i < rows.length; i++) {
    const line = serializeCsvRow(rows[i]!, delimiter)
    // Each additional record introduces exactly one separator. UTF-16 has
    // two bytes per JS code unit, including each half of a surrogate pair.
    let cost = 1
    if (bySize)
      cost =
        format.encoding === "utf-8"
          ? utf8.encode(line).length + linebreak.length
          : (line.length + linebreak.length) * 2
    if (fixed + cost > limit)
      return { kind: "tooLarge", row: i, bytes: fixed + cost }
    if (used + cost > limit) finish()
    lines.push(line)
    used += cost
  }
  finish()

  const stem =
    filename
      .replace(/\.csv$/i, "")
      .replace(/[/\\]/g, "_")
      .trim() || "data"
  const digits = String(parts.length).length
  const files = parts.map((part, index) => {
    const number = String(index + 1).padStart(digits, "0")
    return new File([part], `${stem}-part-${number}.csv`, { type: "text/csv" })
  })
  return { files, totalRows, zipName: `${stem}-split.zip` }
}
