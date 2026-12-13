import { CFB, read } from "xlsx"
import type { ParsingOptions, WorkSheet } from "xlsx"

export type Source = { sheet: string; table: string }

export function readNumbers(bytes: Uint8Array) {
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) throw new Error("unsupported")
  const archive = CFB.read(bytes, { type: "buffer" })
  if (archive.FullPaths.some((path: string) => /\.iwpv2(?:$|\/)/i.test(path)))
    throw new Error("protected")
  if (
    !archive.FullPaths.some((path: string) =>
      path.endsWith("/Index/Document.iwa")
    )
  )
    throw new Error("unsupported")
  const options: ParsingOptions & { numbersNames: boolean } = {
    type: "array",
    numbersNames: true,
    cellDates: false,
    cellNF: true,
    cellHTML: false,
    WTF: true,
  }
  const book = read(bytes, options)
  if (book.bookType !== "numbers") throw new Error("unsupported")
  return book
}

// Numbers encodes dates and durations as numbers with different display rules.
export function prepareNumbersTable(sheet: WorkSheet, target: "xlsx" | "text") {
  const source: Source | undefined = sheet["!numbers"]
  if (!source) throw new Error("unsupported")
  for (const [address, cell] of Object.entries(sheet)) {
    if (address.startsWith("!")) continue
    if (target === "xlsx" && cell.t === "s" && String(cell.v).length > 32767)
      throw new Error("unsupported")
    delete cell.f
    delete cell.F
    delete cell.l
    delete cell.c
    delete cell.w
    if (cell.t === "e") cell.v = 15
    if (cell.t !== "n") continue
    if (!Number.isFinite(cell.v)) throw new Error("unsupported")
    // Excel's General formatter can round long identifiers to six digits.
    if (!cell.z || cell.z === "General") cell.w = String(cell.v)
    if (cell.numbersType === 7) {
      cell.z = "0.###############"
      cell.w = String(cell.v)
    } else if (cell.numbersType === 5) {
      cell.z = "yyyy-mm-dd hh:mm:ss"
      // SheetJS returns Numbers dates as days from 1904, but its Excel
      // formatter emits an empty string for negative serials.
      const seconds = Math.round(Number(cell.v) * 86400)
      const date = new Date(Date.UTC(1904, 0, 1) + seconds * 1000)
      cell.w = date.toISOString().replace("T", " ").replace(".000Z", "")
    }
  }
  return source
}
