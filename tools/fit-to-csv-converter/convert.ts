import FitParser, {
  fitTimestampToUnixMilliseconds,
  type ParsedFit,
} from "fit-file-parser"

const headers = {
  part: "file_index",
  row: "record_index",
  time: "timestamp_utc",
  heart: "heart_rate_bpm",
  power: "power_w",
  cadence: "cadence_rpm",
  distance: "distance_m",
  speed: "speed_m_s",
  altitude: "altitude_m",
  temperature: "temperature_c",
  latitude: "latitude",
  longitude: "longitude",
}
type Key = keyof typeof headers
type Sample = Partial<Record<Key, number | string | undefined>>
type RecordData = NonNullable<ParsedFit["records"]>[number]
type Export = { columns: Key[]; file: Blob }
export type Result =
  | { count: number; preview: Sample[]; basic: Export; gps?: Export }
  | "empty"
  | "invalid"
  | "limit"
const firstAbsolute = fitTimestampToUnixMilliseconds(0x10000000)
function coordinate(value: number | undefined, limit: number) {
  return value !== undefined && Math.abs(value) <= limit
    ? Number(value.toFixed(7))
    : undefined
}
function sample(r: RecordData, part: number, index: number): Sample {
  const altitude = r.enhanced_altitude ?? r.altitude
  const row: Sample = {
    part,
    row: index,
    time:
      r.timestamp && +r.timestamp >= firstAbsolute
        ? r.timestamp.toISOString()
        : undefined,
    heart: r.heart_rate,
    power: r.power,
    cadence:
      r.cadence === undefined
        ? r.cadence256
        : r.cadence + (r.fractional_cadence ?? 0),
    distance: r.distance,
    speed: r.enhanced_speed ?? r.speed,
    altitude: altitude === undefined ? undefined : Number(altitude.toFixed(1)),
    temperature: r.temperature,
    latitude: coordinate(r.position_lat, 90),
    longitude: coordinate(r.position_long, 180),
  }
  for (const [key, value] of Object.entries(row)) {
    if (key !== "time" && value !== undefined && !Number.isFinite(value))
      throw new Error("Invalid FIT measurement")
  }
  return row
}
function csv(rows: Sample[], columns: Key[]): Export {
  // Only fixed headers, ISO dates and finite numeric measurements are exported.
  const lines = rows.map((row) => columns.map((key) => row[key]).join(","))
  return {
    columns,
    file: new Blob(
      [
        "\uFEFF",
        columns.map((key) => headers[key]).join(","),
        "\r\n",
        lines.join("\r\n"),
        "\r\n",
      ],
      { type: "text/csv;charset=utf-8" }
    ),
  }
}
export async function convert(file: File): Promise<Result> {
  if (file.size > 8 * 1024 * 1024) return "limit"
  const parts = await new FitParser({
    force: false,
    strict: true,
    includeRawDeveloperFields: [20], // record messages
  }).parseFilesAsync(await file.arrayBuffer())
  const rows: Sample[] = []
  for (const [i, part] of parts.entries()) {
    const kind = part.file_ids?.[0]?.type
    if (kind !== undefined && kind !== "activity" && kind !== "course")
      return "invalid"
    const records = part.records ?? []
    if (rows.length + records.length > 200000) return "limit"
    // The decoder merges custom fields by name. Omit ambiguous readings
    // only on records where the custom field was actually present.
    const names = new Map(
      part.field_descriptions?.map((field) => [
        field.developer_data_index + "/" + field.field_definition_number,
        field.field_name,
      ])
    )
    for (const field of part.raw_developer_fields ?? []) {
      const name = names.get(
        field.developer_data_index + "/" + field.field_definition_number
      )
      if (name) Reflect.deleteProperty(records[field.message_index]!, name)
    }
    for (const [j, record] of records.entries())
      rows.push(sample(record, i + 1, j + 1))
  }
  const keys = Object.keys(headers) as Key[]
  const columns = keys.filter((key) =>
    key === "part"
      ? parts.length > 1
      : rows.some((row) => row[key] !== undefined)
  )
  if (!columns.some((k) => k !== "row" && k !== "part")) return "empty"
  const basic = columns.filter((k) => k !== "latitude" && k !== "longitude")
  return {
    count: rows.length,
    preview: rows.slice(0, 8),
    basic: csv(rows, basic),
    gps: columns.length > basic.length ? csv(rows, columns) : undefined,
  }
}
