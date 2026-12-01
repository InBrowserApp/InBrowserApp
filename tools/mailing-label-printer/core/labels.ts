import { CsvRowError, readCsvRows } from "@workspace/record-csv"

type Geometry = {
  paperWidth: number
  paperHeight: number
  columns: number
  rows: number
  width: number
  height: number
  left: number
  top: number
  pitchX: number
  pitchY: number
}

const inch = 25.4

export const layouts = {
  letter: {
    paperWidth: 8.5 * inch,
    paperHeight: 11 * inch,
    columns: 3,
    rows: 10,
    width: 2.625 * inch,
    height: inch,
    left: 0.1875 * inch,
    top: 0.5 * inch,
    pitchX: 2.75 * inch,
    pitchY: inch,
  },
  a4: {
    paperWidth: 210,
    paperHeight: 297,
    columns: 2,
    rows: 7,
    width: 99.06,
    height: 38.1,
    left: 4.67,
    top: 15.15,
    pitchX: 101.6,
    pitchY: 38.1,
  },
} as const satisfies Record<string, Geometry>

export type Layout = keyof typeof layouts
export type SheetLabel = { address: string; index: number; slot: number }

function compactAddress(address: string) {
  return address
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n")
}

export function parseAddresses(source: string) {
  return source
    .replace(/\r\n?/g, "\n")
    .split(/\n[ \t]*\n/)
    .map(compactAddress)
    .filter(Boolean)
}

export function addressesFromCsv(source: string) {
  const [header = [], ...records] = readCsvRows(source)
  if (!header.some((entry) => entry.trim())) return []

  return records.flatMap((record, index) => {
    if (record.slice(header.length).some((entry) => entry.trim())) {
      throw new CsvRowError(index + 2)
    }

    const address = compactAddress(record.join("\n"))
    return address ? [address] : []
  })
}

export function capacity(layout: Layout) {
  const { columns, rows } = layouts[layout]
  return columns * rows
}

export function labelPosition(layout: Layout, slot: number) {
  const { columns, left, top, pitchX, pitchY } = layouts[layout]
  return {
    x: left + (slot % columns) * pitchX,
    y: top + Math.floor(slot / columns) * pitchY,
  }
}

export function makeSheets(
  addresses: readonly string[],
  layout: Layout,
  first: number
) {
  if (addresses.length === 0) return []

  const slots = capacity(layout)
  const offset = first - 1
  const sheets: SheetLabel[][] = Array.from(
    { length: Math.ceil((addresses.length + offset) / slots) },
    () => []
  )
  addresses.forEach((address, index) => {
    const position = offset + index
    sheets[Math.floor(position / slots)]!.push({
      address,
      index,
      slot: position % slots,
    })
  })
  return sheets
}
