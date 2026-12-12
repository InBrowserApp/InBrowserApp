import {
  encodeCsv,
  readCsvTable,
  serializeCsv,
} from "@workspace/record-csv/table"

export type SplitError = "invalidLimit" | "noRows" | "invalidCsv"

type Split = {
  files: File[]
  totalRows: number
  zipName: string
}

export function splitCsv(
  bytes: Uint8Array,
  filename: string,
  limit: number
): Split | SplitError {
  if (!Number.isSafeInteger(limit) || limit < 1) return "invalidLimit"
  let csv: ReturnType<typeof readCsvTable>
  try {
    csv = readCsvTable(bytes, filename)
  } catch (error) {
    return (error as Error).message === "empty" ? "noRows" : "invalidCsv"
  }

  const { rows, format } = csv
  const totalRows = rows.length - 1
  if (totalRows < 1) return "noRows"
  const header = rows[0]!
  const stem =
    filename
      .replace(/\.csv$/i, "")
      .replace(/[/\\]/g, "_")
      .trim() || "data"
  const partCount = Math.ceil(totalRows / limit)
  const digits = String(partCount).length
  const files = []
  for (let part = 0; part < partCount; part++) {
    const start = 1 + part * limit
    const records = [header, ...rows.slice(start, start + limit)]
    const text = serializeCsv(records, undefined, format)
    const number = String(part + 1).padStart(digits, "0")
    files.push(
      new File([encodeCsv(text, format)], `${stem}-part-${number}.csv`, {
        type: "text/csv",
      })
    )
  }
  return { files, totalRows, zipName: `${stem}-split.zip` }
}
