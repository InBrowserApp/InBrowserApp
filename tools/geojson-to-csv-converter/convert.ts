import { serializeCsv } from "@workspace/record-csv/table"
import { isLosslessNumber, parse, stringify } from "lossless-json"
import type { CsvFormat } from "@workspace/record-csv/table"

const previewRows = 20
const csvFormat: CsvFormat = {
  delimiter: ",",
  linebreak: "\r\n",
  finalLinebreak: true,
  directive: "",
  encoding: "utf-8",
  bom: true,
  extension: "csv",
}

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
  const parts = ["\uFEFF", serializeCsv([columns], undefined, csvFormat)]
  const preview: string[][] = []
  for (const record of records) {
    const row = columns.map((key) =>
      Object.hasOwn(record, key) ? cell(record[key]) : ""
    )
    if (preview.length < previewRows) preview.push(row)
    parts.push(serializeCsv([row], undefined, csvFormat))
  }
  return {
    output: new Blob(parts, { type: "text/csv;charset=utf-8" }),
    columns,
    preview,
    count: records.length,
  }
}
