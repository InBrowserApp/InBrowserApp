import { CsvRowError, readCsvRows } from "@workspace/record-csv"

import { capacity } from "@workspace/label-sheets"
import type { Layout } from "@workspace/label-sheets"

export { capacity, labelPosition, layouts } from "@workspace/label-sheets"
export type { Layout } from "@workspace/label-sheets"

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
