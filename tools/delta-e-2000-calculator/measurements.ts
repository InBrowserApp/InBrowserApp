import { CsvRowError, readCsvRows, writeCsv } from "@workspace/record-csv"

import { deltaE2000 } from "./delta-e"

const labColumns = [
  "target_l",
  "target_a",
  "target_b",
  "measured_l",
  "measured_a",
  "measured_b",
]

export const example = [
  ["sample", ...labColumns].join(","),
  "Blue-01,50,2.6772,-79.7751,50,0,-82.7485",
  "Blue-02,50,-1.3802,-84.2814,50,0,-82.7485",
  "Neutral-01,50,0,0,50,0,0",
].join("\n")

export type Measurement = {
  row: number
  sample: string
  values: string[]
  delta: number | null
}

type Parsed =
  | { kind: "empty" | "noRows" }
  | { kind: "missingColumns"; columns: string[] }
  | { kind: "badRecord"; row: number }
  | { kind: "rows"; measurements: Measurement[] }

function normalize(header: string) {
  return header
    .trim()
    .toLowerCase()
    .replace(/[\s_*–-]+/g, "")
}

function numeric(text: string) {
  return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(text)
    ? Number(text.replace(",", "."))
    : NaN
}

export function parseMeasurements(source: string): Parsed {
  if (!source.trim()) return { kind: "empty" }

  let header: string[]
  let records: string[][]
  try {
    ;[header = [], ...records] = readCsvRows(source)
  } catch (cause) {
    if (cause instanceof CsvRowError)
      return { kind: "badRecord", row: cause.row }
    throw cause
  }
  const headers = header.map(normalize)
  const indices = labColumns.map((column) => {
    const key = normalize(column)
    const first = headers.indexOf(key)
    return first === headers.lastIndexOf(key) ? first : -1
  })
  const missing = labColumns.filter((_, index) => indices[index] === -1)
  if (missing.length) return { kind: "missingColumns", columns: missing }

  const sampleColumn = headers.indexOf("sample")
  const measurements = records.flatMap((cells, index): Measurement[] => {
    if (!cells.some((cell) => cell.trim())) return []

    const values = indices.map((column) => cells[column]?.trim() ?? "")
    const [tl, ta, tb, ml, ma, mb] = values.map(numeric)
    const extraValues = cells.slice(headers.length).some((cell) => cell.trim())
    const delta =
      !extraValues && [tl, ta, tb, ml, ma, mb].every(Number.isFinite)
        ? deltaE2000([tl!, ta!, tb!], [ml!, ma!, mb!])
        : NaN
    return [
      {
        row: index + 2,
        sample: cells[sampleColumn]?.trim() ?? "",
        values,
        delta: Number.isFinite(delta) ? delta : null,
      },
    ]
  })

  return measurements.length
    ? { kind: "rows", measurements }
    : { kind: "noRows" }
}

export function statusFor(delta: Measurement["delta"], tolerance: number) {
  if (delta === null) return "invalidLab"
  return delta > tolerance ? "above" : "within"
}

export function resultsCsv(measurements: Measurement[], tolerance: number) {
  return (
    "\uFEFF" +
    writeCsv(
      ["row", "sample", ...labColumns, "tolerance", "delta_e_00", "status"],
      measurements.map((measurement) => [
        measurement.row,
        measurement.sample,
        ...measurement.values,
        tolerance,
        measurement.delta ?? "",
        measurement.delta === null
          ? "invalid"
          : statusFor(measurement.delta, tolerance),
      ])
    )
  )
}
