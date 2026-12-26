import {
  activityCsv,
  type ActivitySample,
  type ActivityCsvResult,
} from "@workspace/record-csv/activity"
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
export type Key = keyof typeof headers
type Sample = ActivitySample<Key>
export type Result = ActivityCsvResult<Key>
type RecordData = NonNullable<ParsedFit["records"]>[number]
const firstAbsolute = fitTimestampToUnixMilliseconds(0x10000000)
function coordinate(value: number | undefined, limit: number) {
  return value !== undefined && Math.abs(value) <= limit
    ? Number(value.toFixed(7))
    : undefined
}
function sample(
  r: RecordData,
  part: number | undefined,
  index: number
): Sample {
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
export class FitLimitError extends Error {}

export async function convert(file: File): Promise<Result> {
  if (file.size > 8 * 1024 * 1024) return "limit"
  let recordCount = 0
  let messageCount = 0
  const parts = await new FitParser({
    force: false,
    strict: true,
    nativeFieldsOnly: true,
    maxFiles: 1024,
    onMessage(number) {
      // Bound both retained records and other messages before allocation grows.
      if (++messageCount > 500000 || (number === 20 && ++recordCount > 200000))
        throw new FitLimitError()
    },
  }).parseFilesAsync(await file.arrayBuffer())
  const rows: Sample[] = []
  for (const [i, part] of parts.entries()) {
    const kind = part.file_ids?.[0]?.type
    if (kind !== undefined && kind !== "activity" && kind !== "course")
      return "invalid"
    const records = part.records ?? []
    let ticks = 0
    for (const [j, record] of records.entries()) {
      // FIT field 8 packs speed and a rolling distance into two 12-bit values.
      const bytes = record.compressed_speed_distance
      if (record.distance !== undefined)
        ticks = Math.floor(record.distance * 16)
      if (Array.isArray(bytes) && bytes.length === 3) {
        const bits =
          (bytes[0] ?? 255) |
          ((bytes[1] ?? 255) << 8) |
          ((bytes[2] ?? 255) << 16)
        record.speed ??= (bits & 0xfff) / 100
        if (record.distance === undefined) {
          ticks += ((bits >>> 12) - ticks) & 0xfff
          record.distance = ticks / 16
        }
      }
      rows.push(sample(record, parts.length > 1 ? i + 1 : undefined, j + 1))
    }
  }
  return activityCsv(rows, headers, ["row", "part"])
}
