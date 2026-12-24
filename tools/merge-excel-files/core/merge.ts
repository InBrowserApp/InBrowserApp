import { unzipSync } from "fflate"
import type { WorkBook } from "xlsx"
import { openWorkbook } from "@tool/excel-workbook-splitter/reader"
import { writeXlsx } from "@workspace/spreadsheet-conversion"

type Tab = { index: number; original: string; final: string }
export type Reply =
  | { tabs: Tab[]; missing: number; output: Blob }
  | { error: "invalid"; index: number }
  | { error: "dates" | "formats" | "failed" }

function tabName(original: string, used: Set<string>) {
  let title = original
  let n = 1
  while (used.has(title.normalize().toUpperCase())) {
    const suffix = " (" + ++n + ")"
    const stem = original
      .slice(0, 31 - suffix.length)
      .replace(/[\ud800-\udbff]$/, "")
    title = stem + suffix
  }
  used.add(title.normalize().toUpperCase())
  return title
}

export async function merge(files: File[]): Promise<Reply> {
  const used = new Set<string>()
  const tabs: Tab[] = []
  const formats = new Set<string>()
  const output: WorkBook & { SSF: Record<number, string> } = {
    SheetNames: [],
    Sheets: Object.create(null),
    SSF: { 0: "General" },
  }
  let date1904: boolean | undefined
  let missing = 0
  let expanded = 0
  for (const [index, file] of files.entries()) {
    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      // Check the combined uncompressed size before loading each workbook.
      unzipSync(bytes, {
        filter(entry) {
          expanded += entry.originalSize
          return false
        },
      })
      if (expanded > 100 * 1024 * 1024) return { error: "failed" }
      const { book, sheets } = openWorkbook(bytes)
      const epoch = !!book.Workbook?.WBProps?.date1904
      if (date1904 !== undefined && epoch !== date1904)
        return { error: "dates" }
      date1904 = epoch
      for (const sheet of sheets) {
        if (sheet.hidden) continue
        const final = tabName(sheet.name, used)
        output.SheetNames.push(final)
        const data = book.Sheets[sheet.name]!
        // With a fresh SSF table SheetJS assigns IDs 60–391, then silently drops formats.
        for (const key in data) {
          const format = data[key].z
          if (format && format !== "General") formats.add(format)
          if (formats.size > 332) return { error: "formats" }
        }
        output.Sheets[final] = data
        tabs.push({ index, original: sheet.name, final })
        missing += sheet.missing
      }
    } catch {
      return { error: "invalid", index }
    }
  }
  output.Workbook = { WBProps: { date1904 } }
  return {
    tabs,
    missing,
    output: new Blob([writeXlsx(output)], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  }
}
