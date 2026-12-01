import FitParser, {
  fitTimestampToUnixMilliseconds,
  type ParsedFit,
} from "fit-file-parser"
import { escapeXml } from "@workspace/geospatial/xml"
import type { Feature } from "geojson"

type TrackPoint = {
  lat: number
  lon: number
  elevation?: number
  time?: Date
}

const parser = new FitParser({ force: false, strict: true })
// Below this FIT timestamp threshold, the value represents a relative offset.
const firstAbsoluteTimestamp = fitTimestampToUnixMilliseconds(0x10000000)

function sum(values: (number | undefined)[]) {
  if (!values.length) return undefined
  let total = 0
  for (const value of values) {
    if (value === undefined) return undefined
    total += value
  }
  return total
}

function readPart(data: ParsedFit) {
  const { records = [], events = [], sessions = [], file_ids, course } = data
  const type = file_ids?.[0]?.type
  if (type !== undefined && type !== "activity" && type !== "course") {
    throw new Error("Unsupported FIT file type")
  }

  const boundaries = [
    ...events
      .filter(
        ({ event, event_type }) => event === "timer" && event_type === "start"
      )
      .map(({ timestamp }) => timestamp),
    ...sessions.map(({ start_time }) => start_time),
  ]
    .flatMap((time) => (time ? [+time] : []))
    .sort((first, second) => first - second)

  const segments: TrackPoint[][] = []
  let active: TrackPoint[] | undefined
  let boundary = 0
  let recordedDistance: number | undefined
  let heartRateSum = 0
  let heartRateCount = 0
  for (const record of records) {
    recordedDistance = record.distance ?? recordedDistance
    if (record.heart_rate !== undefined) {
      heartRateSum += record.heart_rate
      heartRateCount++
    }
    const { position_lat: lat, position_long: lon, timestamp: time } = record
    while (
      time &&
      boundary < boundaries.length &&
      +time >= boundaries[boundary]!
    ) {
      active = undefined
      boundary++
    }
    if (
      lat === undefined ||
      lon === undefined ||
      Math.abs(lat) > 90 ||
      Math.abs(lon) > 180
    ) {
      active = undefined
      continue
    }
    if (!active) {
      active = []
      segments.push(active)
    }
    active.push({
      lat,
      lon,
      time: time && +time >= firstAbsoluteTimestamp ? time : undefined,
      elevation: record.enhanced_altitude ?? record.altitude,
    })
  }

  return {
    segments,
    name: course?.name,
    distance:
      sum(sessions.map(({ total_distance }) => total_distance)) ??
      (sessions.length <= 1 ? recordedDistance : undefined),
    duration: sum(sessions.map(({ total_timer_time }) => total_timer_time)),
    heartRate: sessions.length === 1 ? sessions[0]?.avg_heart_rate : undefined,
    heartRateSum,
    heartRateCount,
  }
}

export async function readFit(buffer: ArrayBuffer) {
  const parts = (await parser.parseFilesAsync(buffer)).map(readPart)
  const segments = parts.flatMap((part) => part.segments)
  const heartRateCount = parts.reduce(
    (count, part) => count + part.heartRateCount,
    0
  )
  const heartRateSum = parts.reduce(
    (total, part) => total + part.heartRateSum,
    0
  )

  return {
    segments,
    gpsPoints: segments.reduce((count, segment) => count + segment.length, 0),
    name: parts.length === 1 ? parts[0]?.name : undefined,
    distance: sum(parts.map((part) => part.distance)),
    duration: sum(parts.map((part) => part.duration)),
    heartRate:
      (parts.length === 1 ? parts[0]?.heartRate : undefined) ??
      (heartRateCount ? heartRateSum / heartRateCount : undefined),
  }
}

export function mapFeatures(segments: TrackPoint[][]): Feature[] {
  return segments.map((segment) => ({
    type: "Feature",
    properties: {},
    geometry:
      segment.length === 1
        ? { type: "Point", coordinates: [segment[0]!.lon, segment[0]!.lat] }
        : {
            type: "LineString",
            coordinates: segment.map(({ lon, lat }) => [lon, lat]),
          },
  }))
}

function decimal(value: number) {
  return value.toFixed(9).replace(/\.?0+$/, "")
}

export function exportGpx(segments: TrackPoint[][], name: string) {
  const track = segments.map((segment) => {
    const points = segment.map(
      ({ lat, lon, elevation, time }) =>
        `<trkpt lat="${decimal(lat)}" lon="${decimal(lon)}">${elevation === undefined ? "" : `<ele>${decimal(elevation)}</ele>`}${time ? `<time>${time.toISOString()}</time>` : ""}</trkpt>`
    )
    return `<trkseg>\n${points.join("\n")}\n</trkseg>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="InBrowser.App" xmlns="http://www.topografix.com/GPX/1/1">
<trk><name>${escapeXml(name)}</name>
${track.join("\n")}
</trk>
</gpx>
`
}
