import { read } from "xlsx"
import type { Sheet } from "@tool/csv-to-ofx-converter/data"

export function readExcel(bytes: ArrayBuffer): Sheet[] {
  const signature = new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 8))
  const zip = [0x50, 0x4b, 0x03, 0x04].every(
    (byte, index) => signature[index] === byte
  )
  const ole = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1].every(
    (byte, index) => signature[index] === byte
  )
  if (!zip && !ole) throw new Error("Invalid Excel workbook")

  const book = read(bytes, { type: "array", dense: true })
  const date1904 = book.Workbook?.WBProps?.date1904
  return book.SheetNames.map((name) => ({
    name,
    date1904,
    rows: (book.Sheets[name]!["!data"] ?? []).map((row) =>
      row.map((cell) =>
        cell &&
        cell.t !== "e" &&
        (typeof cell.v === "string" || typeof cell.v === "number")
          ? cell.v
          : undefined
      )
    ),
  }))
}
