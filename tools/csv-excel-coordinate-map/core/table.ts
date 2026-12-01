import type { Feature, FeatureCollection, Point } from "geojson"

export type Cell = string | number | boolean | null
export type Table = { name: string; headers: string[]; rows: Cell[][] }

const aliases = {
  latitude: [
    "latitude",
    "lat",
    "latitud",
    "latitudine",
    "breitengrad",
    "breedtegraad",
    "широта",
    "緯度",
    "纬度",
    "위도",
    "lintang",
    "latitudinal",
    "ละติจูด",
    "vĩđộ",
  ],
  longitude: [
    "longitude",
    "lon",
    "lng",
    "long",
    "longitud",
    "longitudine",
    "lengtegraad",
    "längengrad",
    "долгота",
    "經度",
    "经度",
    "経度",
    "경도",
    "bujur",
    "ลองจิจูด",
    "kinhđộ",
  ],
  label: [
    "name",
    "label",
    "title",
    "nom",
    "nombre",
    "nome",
    "naam",
    "название",
    "名称",
    "名稱",
    "名前",
    "이름",
    "ชื่อ",
    "nama",
  ],
}

function normalized(header: string) {
  return header
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "")
    .replace(/(?:degrees|deg)$/, "")
}

export function guessColumns(headers: string[]) {
  const names = headers.map(normalized)
  return {
    latitude: names.findIndex((name) => aliases.latitude.includes(name)),
    longitude: names.findIndex((name) => aliases.longitude.includes(name)),
    label: names.findIndex((name) => aliases.label.includes(name)),
  }
}

function uniqueHeaders(input: Cell[], size: number) {
  const reserved = new Set(input.map((value) => String(value ?? "").trim()))
  const used = new Set<string>()
  return Array.from({ length: size }, (_, index) => {
    const header = String(input[index] ?? "").trim()
    const name = header || `column_${index + 1}`
    let result = name
    for (
      let suffix = 2;
      used.has(result) || (result !== header && reserved.has(result));
      suffix++
    ) {
      result = `${name} (${suffix})`
    }
    used.add(result)
    return result
  })
}

export function buildTable(name: string, values: Cell[][]): Table {
  const [first, ...rows] = values
  if (!first) return { name, headers: [], rows }
  const width = rows.reduce(
    (size, row) => Math.max(size, row.length),
    first.length
  )
  return { name, headers: uniqueHeaders(first, width), rows }
}

function coordinate(value: Cell | undefined, max: number) {
  const text = typeof value === "string" ? value.trim() : ""
  const number =
    typeof value === "number"
      ? value
      : /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(text)
        ? Number(text.replace(",", "."))
        : Number.NaN
  return Math.abs(number) <= max ? number : null
}

type Projection = {
  features: Feature<Point, null>[]
  sourceRows: Cell[][]
  skipped: number
}

export function projectTable(
  table: Table,
  latitude: number,
  longitude: number
): Projection {
  const features: Projection["features"] = []
  const sourceRows: Cell[][] = []
  for (const row of table.rows) {
    const lat = coordinate(row[latitude], 90)
    const lon = coordinate(row[longitude], 180)
    if (lat === null || lon === null) continue
    features.push({
      type: "Feature",
      properties: null,
      geometry: { type: "Point", coordinates: [lon, lat] },
    })
    sourceRows.push(row)
  }
  return { features, sourceRows, skipped: table.rows.length - features.length }
}

export function exportPoints(
  table: Table,
  projection: Projection
): FeatureCollection<Point> {
  return {
    type: "FeatureCollection",
    features: projection.features.map((feature, index) => ({
      ...feature,
      properties: Object.fromEntries(
        table.headers.map((header, column) => [
          header,
          projection.sourceRows[index]![column] ?? null,
        ])
      ),
    })),
  }
}
