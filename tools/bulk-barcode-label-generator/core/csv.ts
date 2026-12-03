import { CsvRowError } from "@workspace/record-csv"
import { parseCsv } from "@workspace/record-csv/table"

export type CsvRecord = { row: number; cells: string[] }

function parseLabelTable(source: string) {
  const detected = parseCsv(source)
  if (detected.format.delimiter === "," || detected.format.directive)
    return detected

  // Prefer a consistent comma-delimited header and records over punctuation in values.
  try {
    const standard = parseCsv(source, "", "utf-8", ",")
    const width = standard.rows[0]!.length
    if (
      detected.rows[0]!.length === 1 ||
      (width > 1 && standard.rows.every((row) => row.length <= width))
    ) {
      return standard
    }
  } catch {
    // A different delimiter can make an otherwise valid quoted field ambiguous.
  }
  return detected
}

export function readLabelsCsv(source: string) {
  if (!source.trim()) return { headers: [], rows: [] }

  const {
    rows: [columns = [], ...records],
    format,
  } = parseLabelTable(source)
  const rows = records.flatMap((cells, index): CsvRecord[] => {
    if (!cells.some((cell) => cell.trim())) return []
    const row = index + (format.directive ? 3 : 2)
    if (cells.slice(columns.length).some((cell) => cell.trim())) {
      throw new CsvRowError(row)
    }
    return [{ row, cells }]
  })
  const headers = columns.map((header) => header.trim())
  return { headers, rows }
}

export const sampleCsv = `SKU,Product
001024,Canvas Tote
001025,Ceramic Mug
001026,Desk Organizer
001027,Glass Bottle
001028,Linen Apron
001029,Market Basket
001030,Notebook Set
001031,Oak Tray
001032,Paper Clips
001033,"Pens, Black"
001034,Steel Ruler
001035,Travel Pouch
`

export const sample = readLabelsCsv(sampleCsv)
