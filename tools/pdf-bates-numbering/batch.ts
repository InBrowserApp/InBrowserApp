import { writeCsv } from "@workspace/record-csv"

export const positions = [
  "bottomRight",
  "bottomLeft",
  "topRight",
  "topLeft",
] as const

export type Position = (typeof positions)[number]
export type NumberFormat = {
  prefix: string
  suffix: string
  start: number
  digits: number
}

type SourcePdf = { name: string; pages: number }

export type NumberedRange = SourcePdf & {
  outputName: string
  firstNumber: number
  first: string
  last: string
}

export const indexName = "bates-index.csv"

export class BatesDocumentError extends Error {
  constructor(
    readonly filename: string,
    cause: unknown
  ) {
    super("Could not stamp the PDF", { cause })
  }
}

export function isNumberFormat(format: NumberFormat) {
  const printableAscii = /^[\x20-\x7e]*$/
  return (
    printableAscii.test(format.prefix) &&
    printableAscii.test(format.suffix) &&
    Number.isSafeInteger(format.start) &&
    format.start >= 0 &&
    Number.isInteger(format.digits) &&
    format.digits >= 1 &&
    format.digits <= 15
  )
}

export function batesLabel(value: number, format: NumberFormat) {
  return `${format.prefix}${String(value).padStart(format.digits, "0")}${format.suffix}`
}

export function numberRanges(
  files: readonly SourcePdf[],
  format: NumberFormat
) {
  const total = files.reduce((count, file) => count + file.pages, 0)
  if (!Number.isSafeInteger(format.start + (Math.max(total, 1) - 1)))
    return null

  const padding = String(files.length).length
  let pagesBefore = 0
  return files.map((file, index): NumberedRange => {
    const firstNumber = format.start + pagesBefore
    pagesBefore += file.pages
    const stem = file.name
      .replace(/\.pdf$/i, "")
      .replace(/[\\/:*?"<>|]/g, "_")
      .replace(/\p{Cc}/gu, "_")
      .trim()
    const order = String(index + 1).padStart(padding, "0")
    return {
      ...file,
      outputName: `${order}-${stem || "document"}-bates.pdf`,
      firstNumber,
      first: batesLabel(firstNumber, format),
      last: batesLabel(format.start + (pagesBefore - 1), format),
    }
  })
}

export function rangeIndex(ranges: NumberedRange[]) {
  return (
    "\uFEFF" +
    writeCsv(
      ["Original file", "Numbered file", "Pages", "First Bates", "Last Bates"],
      ranges.map((file) => [
        file.name,
        file.outputName,
        file.pages,
        file.first,
        file.last,
      ])
    )
  )
}
