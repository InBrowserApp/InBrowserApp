import { parseCsv } from "@workspace/record-csv/table"
import { gpxTimestamp } from "@workspace/geospatial/gpx"
import { escapeXml } from "@workspace/geospatial/xml"

export const fields = [
  "latitude",
  "longitude",
  "name",
  "elevation",
  "time",
] as const
export type Field = (typeof fields)[number]
export type Mapping = Record<Field, number>
const tags = { waypoints: "wpt", route: "rtept", track: "trkpt" }
export type Kind = keyof typeof tags
const aliases = {
  latitude: ["lat", "latitude"],
  longitude: ["longitude", "long", "lng", "lon"],
  name: ["name", "pointname", "label", "title"],
  elevation: ["elevation", "ele", "altitude", "alt", "elevationm"],
  time: ["timestamp", "time", "datetime"],
}
const normalize = (name: string) =>
  name.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "")
type Table = {
  rows: { cells: string[]; row: number }[]
  header: boolean
  columns: string[]
  mapping: Mapping
}

function startsWithPair(cells: string[]) {
  return (
    cells.length >= 2 && decimal(cells[0]!.trim()) && decimal(cells[1]!.trim())
  )
}

export function parse(
  text: string,
  labels: Record<Field, string>,
  delimiter: string,
  header?: boolean
): { table?: Table; error?: "invalid" | "limit" } {
  if (!text.trim()) return {}
  // Bound allocations before the CSV reader materializes rows, including blank lines.
  if (text.length > 2_000_000) return { error: "limit" }
  const endings = /\r\n?|\n/g
  let breaks = 0
  while (endings.test(text)) {
    if (++breaks > 100_000) return { error: "limit" }
  }
  const rows: Table["rows"] = []
  try {
    // A headerless pair like 48,12;-2,34 otherwise scores as three CSV columns.
    const firstLine = /^[\r\n]*([^\r\n]+)/.exec(text)![1]!
    const pairSeparator = ["\t", ";"].find((separator) =>
      startsWithPair(firstLine.split(separator, 2))
    )
    const csv = parseCsv(text, "", "utf-8", delimiter || pairSeparator)
    for (const [i, cells] of csv.rows.entries()) {
      if (!csv.blankRows?.has(i)) rows.push({ cells, row: i + 1 })
    }
  } catch {
    return { error: "invalid" }
  }
  const first = rows[0]?.cells
  if (!first || first.length < 2) return { error: "invalid" }
  if (first.length > 100) return { error: "limit" }
  const names = first.map(normalize)
  function find(field: Field) {
    const matches = [normalize(labels[field]), ...aliases[field]]
    return names.findIndex((name) => matches.includes(name))
  }
  const latitude = find("latitude"),
    longitude = find("longitude")
  const hasHeader =
    header ?? ((latitude >= 0 || longitude >= 0) && !startsWithPair(first))
  const mapping = hasHeader
    ? {
        latitude,
        longitude,
        name: find("name"),
        elevation: find("elevation"),
        time: find("time"),
      }
    : { latitude: 0, longitude: 1, name: -1, elevation: -1, time: -1 }
  if (hasHeader) rows.shift()
  if (rows.length > 20000) return { error: "limit" }
  return { table: { rows, header: hasHeader, columns: first, mapping } }
}

function decimal(text: string) {
  if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(text)) return
  return text
    .replace(",", ".")
    .replace(/^\+/, "")
    .replace(/^(-?)\./, "$10.")
    .replace(/\.$/, "")
}
function inRange(value: string, max: number) {
  const [whole, fraction] = value.split(".")
  const magnitude = Math.abs(Number(whole))
  return magnitude < max || (magnitude === max && !/[1-9]/.test(fraction ?? ""))
}
export function convert(table: Table, mapping: Mapping, kind: Kind) {
  if (!table.rows.length) return { error: "empty" } as const
  const indexes = fields.map((key) => mapping[key]).filter((n) => n >= 0)
  if (
    mapping.latitude < 0 ||
    mapping.longitude < 0 ||
    indexes.some((i) => i >= table.columns.length) ||
    new Set(indexes).size !== indexes.length
  )
    return { error: "mapping" } as const
  const tag = tags[kind]
  const points: string[] = []
  for (const { cells, row } of table.rows) {
    if (cells.length !== table.columns.length)
      return { error: "width", row } as const
    const get = (key: Field) => cells[mapping[key]]?.trim() ?? ""
    const lat = decimal(get("latitude"))
    const lon = decimal(get("longitude"))
    if (!lat || !inRange(lat, 90)) return { error: "badLat", row } as const
    if (!lon || !inRange(lon, 180)) return { error: "badLon", row } as const
    const elevation = get("elevation"),
      time = get("time"),
      name = get("name")
    const ele = decimal(elevation)
    if (elevation && !ele) return { error: "badEle", row } as const
    if (time && !gpxTimestamp(time)) return { error: "badTime", row } as const
    // GPX 1.1 uses the half-open longitude interval [-180, 180).
    const longitude = /^0*180(?:\.0+)?$/.test(lon) ? "-180" : lon
    const body = [
      ele && `<ele>${ele}</ele>`,
      time && `<time>${time}</time>`,
      name && `<name>${escapeXml(name)}</name>`,
    ].join("")
    points.push(`  <${tag} lat="${lat}" lon="${longitude}">${body}</${tag}>`)
  }
  const [start, end] =
    kind === "track"
      ? ["<trk><trkseg>", "</trkseg></trk>"]
      : kind === "route"
        ? ["<rte>", "</rte>"]
        : ["", ""]
  function document(lines: string[]) {
    return (
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<gpx version="1.1" creator="InBrowser.App" xmlns="http://www.topografix.com/GPX/1/1">',
        start,
        ...lines,
        end,
        "</gpx>",
      ]
        .filter(Boolean)
        .join("\n") + "\n"
    )
  }
  const xml = document(points)
  return {
    xml,
    preview: points.length > 5 ? document(points.slice(0, 5)) : xml,
    count: points.length,
  }
}
