import { layouts } from "@workspace/label-sheets"
import type { Layout } from "@workspace/label-sheets"
import JsBarcode from "jsbarcode"
import QRCode from "qrcode"

import type { CsvRecord } from "./csv"

export type CodeType = "CODE128" | "QR"
type Symbol = { path: string; columns: number; rows: number }
export type Label = {
  value: string
  caption: string
  symbol: Symbol
}
type Problem = "missingValue" | "invalidValue" | "tooDense"

export const paddingMm = 2
export const captionMm = 4

function barcode(value: string): Symbol {
  const target = { encodings: [] as { data: string }[] }
  JsBarcode(target, value, { format: "CODE128" })
  const bits = target.encodings.map(({ data }) => data).join("")
  // Include a 10-module quiet zone at both ends.
  const path = Array.from(bits.matchAll(/1+/g), (run) => {
    const width = run[0].length
    return `M${run.index + 10} 0h${width}v1h-${width}z`
  }).join("")
  return { path, columns: bits.length + 20, rows: 1 }
}

function qrCode(value: string): Symbol {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" })
  // Include a four-module quiet zone on every edge.
  const path: string[] = []
  for (let y = 0; y < modules.size; y++) {
    for (let x = 0; x < modules.size; x++) {
      if (modules.get(y, x)) path.push(`M${x + 4} ${y + 4}h1v1h-1z`)
    }
  }
  const size = modules.size + 8
  return { path: path.join(""), columns: size, rows: size }
}

export function makeLabels(
  rows: readonly CsvRecord[],
  dataColumn: number,
  textColumn: number,
  format: CodeType,
  layout: Layout
) {
  const labels: Label[] = []
  const problems: { row: number; reason: Problem }[] = []
  const { width, height } = layouts[layout]

  for (const { row, cells } of rows) {
    const value = cells[dataColumn] ?? ""
    const caption = cells[textColumn]?.trim() ?? ""
    if (!value.trim()) {
      problems.push({ row, reason: "missingValue" })
      continue
    }

    // JsBarcode treats certain non-ASCII characters as function codes.
    if (format === "CODE128" && /[^ -~]/.test(value)) {
      problems.push({ row, reason: "invalidValue" })
      continue
    }

    let symbol: Symbol
    try {
      symbol = format === "QR" ? qrCode(value) : barcode(value)
    } catch {
      problems.push({ row, reason: "invalidValue" })
      continue
    }

    const usableWidth = width - 2 * paddingMm
    const usableHeight = height - 2 * paddingMm - (caption ? captionMm : 0)
    // Maintain practical module sizes on ordinary office printers.
    const tooDense =
      format === "QR"
        ? Math.min(usableWidth, usableHeight) / symbol.columns < 0.4
        : usableWidth / symbol.columns < 0.25
    if (tooDense) {
      problems.push({ row, reason: "tooDense" })
      continue
    }
    labels.push({ value, caption, symbol })
  }

  return { labels, problems }
}
