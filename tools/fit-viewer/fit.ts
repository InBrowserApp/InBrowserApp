import FitParser, {
  fitTimestampToUnixMilliseconds,
  type ParsedFit,
} from "fit-file-parser"
import {
  gpxTrackFeatures,
  writeGpxTracks,
  type GpxTrackPoint,
} from "@workspace/geospatial/gpx"

export { gpxTrackFeatures as mapFeatures }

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

  const segments: GpxTrackPoint[][] = []
  let active: GpxTrackPoint[] | undefined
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
      time:
        time && +time >= firstAbsoluteTimestamp
          ? time.toISOString()
          : undefined,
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

export function exportGpx(segments: GpxTrackPoint[][], name: string) {
  return writeGpxTracks([{ name, segments }])
}
