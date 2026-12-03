import { zipSync } from "fflate"
import { exportWorksheet } from "./export-worksheet"
import type { Workbook } from "./read-workbook"
import type { CsvArchive } from "./types"

const invalidNameCharacters = /[<>:"/\\|?*\p{Cc}]/gu
const reservedName = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\s*\.|$)/i

function safeName(name: string) {
  const escaped = name.replace(invalidNameCharacters, "_")
  if (!escaped.replace(/[. ]/g, "")) return "Sheet"
  return reservedName.test(escaped.trim()) ? `_${escaped}` : escaped
}

export async function exportCsvArchive(
  workbook: Workbook,
  signal: AbortSignal
): Promise<CsvArchive> {
  // The ZIP writer uses a 16-bit entry count.
  if (workbook.sheets.length > 0xffff) throw new RangeError("ZIP entry count")
  const names = workbook.sheets.map(({ name }) => safeName(name))
  const canonical = (name: string) => name.normalize("NFC").toLowerCase()
  const reserved = new Set(names.map(canonical))
  const used = new Set<string>()
  const files: Record<string, Uint8Array> = Object.create(null)
  const encoder = new TextEncoder()
  let missingCached = 0

  for (const [index, base] of names.entries()) {
    let name = base
    if (used.has(canonical(name))) {
      let suffix = 2
      do {
        name = `${base} (${suffix++})`
      } while (used.has(canonical(name)) || reserved.has(canonical(name)))
    }
    used.add(canonical(name))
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
