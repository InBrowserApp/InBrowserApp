import { zipSync } from "fflate"
import { exportWorksheet } from "./export-worksheet"
import type { Workbook } from "./read-workbook"
import type { CsvArchive } from "./types"
import { safeName, uniqueSheetNames } from "./filenames"

export async function exportCsvArchive(
  workbook: Workbook,
  signal: AbortSignal
): Promise<CsvArchive> {
  // The ZIP writer uses a 16-bit entry count.
  if (workbook.sheets.length > 0xffff) throw new RangeError("ZIP entry count")
  const names = uniqueSheetNames(workbook.sheets.map((sheet) => sheet.name))
  const files: Record<string, Uint8Array> = Object.create(null)
  const encoder = new TextEncoder()
  let missingCached = 0

  for (const [index, name] of names.entries()) {
    const output = await exportWorksheet(
      workbook,
      {
        sheet: index,
        range: "",
        format: "csv",
        values: "formatted",
        firstRowHeader: true,
      },
      signal
    )
    files[`${name}.csv`] = encoder.encode(output.text)
    missingCached += output.missingCached
  }

  signal.throwIfAborted()
  const bytes = zipSync(files).buffer as ArrayBuffer
  return {
    blob: new Blob([bytes], { type: "application/zip" }),
    filename: `${safeName(workbook.filename.replace(/\.[^.]+$/, ""))}-csv.zip`,
    missingCached,
  }
}
