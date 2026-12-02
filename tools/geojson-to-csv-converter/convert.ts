import { serializeCsvRow } from "@workspace/record-csv/table"
import { isLosslessNumber, parse, stringify } from "lossless-json"

const previewRows = 20
const formulaPrefix = /^['=+@\t\r\n\uFF1D\uFF0B\uFF0D\uFF20-]/u
const csvType = { type: "text/csv;charset=utf-8" }

export class NoPropertiesError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !isLosslessNumber(value)
  )
}

function properties(feature: unknown) {
  if (
    !isRecord(feature) ||
    feature.type !== "Feature" ||
    (feature.properties !== null && !isRecord(feature.properties))
  ) {
    throw new Error("Invalid GeoJSON feature properties")
  }
  return feature.properties ?? {}
}

function cell(value: unknown): string {
  if (value === null || value === undefined) return ""
  return typeof value === "string" ? value : (stringify(value) ?? "")
}

export function convertGeoJson(text: string) {
  const value: unknown = parse(text.replace(/^\uFEFF/, ""))
  if (!isRecord(value)) throw new Error("Invalid GeoJSON")
  const features =
    value.type === "FeatureCollection" && Array.isArray(value.features)
      ? value.features
      : [value]
  const records = features.map(properties)
  const keys = new Set<string>()
  for (const record of records)
    for (const key of Object.keys(record)) keys.add(key)
  const columns = [...keys]
  if (!columns.length) throw new NoPropertiesError("No feature properties")
  const parts = ["\uFEFF"]
  const originalRows = new Map<number, string>()
  const preview: string[][] = []

  function appendRow(values: unknown[]) {
    const row = values.map(cell)
    const escaped = row.map((text, index) =>
      typeof values[index] === "string" && formulaPrefix.test(text)
        ? "'" + text
        : text
    )
    if (escaped.some((text, index) => text !== row[index])) {
      originalRows.set(parts.length, serializeCsvRow(row, ",") + "\r\n")
    }
    parts.push(serializeCsvRow(escaped, ",") + "\r\n")
    return row
  }

  appendRow(columns)
  for (const record of records) {
    const row = appendRow(
      columns.map((key) =>
        Object.hasOwn(record, key) ? record[key] : undefined
      )
    )
    if (preview.length < previewRows) preview.push(row)
  }
  return {
    output: new Blob(parts, csvType),
    originalOutput: originalRows.size
      ? new Blob(
          parts.map((part, i) => originalRows.get(i) ?? part),
          csvType
        )
      : undefined,
    columns,
    preview,
    count: records.length,
  }
}
