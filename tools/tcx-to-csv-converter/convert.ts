import { gpxTimestamp } from "@workspace/geospatial/gpx"
import {
  activityCsv,
  type ActivitySample,
} from "@workspace/record-csv/activity"
import { SaxesParser } from "saxes"

const headers = {
  time: "timestamp",
  heart: "heart_rate_bpm",
  power: "power_w",
  cadence: "cadence_rpm",
  runCadence: "run_cadence_per_min",
  distance: "distance_m",
  speed: "speed_m_s",
  altitude: "altitude_m",
  row: "trackpoint_index",
  lap: "lap_index",
  track: "track_index",
  latitude: "latitude",
  longitude: "longitude",
}
export type Key = keyof typeof headers
type Point = ActivitySample<Key>
const measurements = new Map<string, Key>([
  ["AltitudeMeters", "altitude"],
  ["DistanceMeters", "distance"],
  ["HeartRateBpm/Value", "heart"],
  ["Position/LatitudeDegrees", "latitude"],
  ["Position/LongitudeDegrees", "longitude"],
  ["Cadence", "cadence"],
  ["Extensions/TPX/Speed", "speed"],
  ["Extensions/TPX/Watts", "power"],
  ["Extensions/TPX/RunCadence", "runCadence"],
])
function read(point: Point, path: string, value: string, legacy: boolean) {
  if (path === "Time") {
    point.time = gpxTimestamp(value)
    return
  }
  const key =
    legacy && path === "HeartRateBpm" ? "heart" : measurements.get(path)
  if (!key || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?$/.test(value)) return
  const n = Number(value)
  if (
    !Number.isFinite(n) ||
    (key !== "altitude" && key !== "latitude" && key !== "longitude" && n < 0)
  )
    return
  if (
    key === "heart" &&
    (!Number.isInteger(n) || n > 255 || (!legacy && n === 0))
  )
    return
  if (key === "power" && (!Number.isInteger(n) || n > 65535)) return
  if (key === "cadence" && (!Number.isInteger(n) || n > (legacy ? 255 : 254)))
    return
  if (key === "runCadence" && (!Number.isInteger(n) || n > 254)) return
  point[key] = n
}
const lapPaths = new Set([
  "Activities/Activity/Lap",
  "Activities/MultiSportSession/FirstSport/Activity/Lap",
  "Activities/MultiSportSession/NextSport/Activity/Lap",
  "Activities/MultiSportSession/NextSport/Transition",
  "History/MultiSport/MultiSportSession/FirstSport/Run/Lap",
  "History/MultiSport/MultiSportSession/NextSport/Run/Lap",
  "History/MultiSport/MultiSportSession/NextSport/Transition",
  "History/Running/Run/Lap",
  "History/Biking/Run/Lap",
  "History/Other/Run/Lap",
])
export class TcxLimitError extends Error {}

export async function convert(file: File) {
  if (file.size > 32 * 1024 * 1024) return "limit"
  const xml = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  const parser = new SaxesParser({ xmlns: true })
  const rows: Point[] = []
  const stack: string[] = []
  let namespace = ""
  let legacy = false
  // v1 groups runs and courses in nested folders.
  function path(end: number) {
    const parts = stack.slice(1, end)
    return (
      legacy
        ? parts.filter((name) => name !== "Folder" && name !== "CourseFolder")
        : parts
    ).join("/")
  }
  let lap = 0,
    track = 0,
    trackDepth = 0
  let point: Point | undefined
  let text: string | undefined
  function append(s: string) {
    if (text !== undefined)
      text = text.length + s.length <= 64 ? text + s : undefined
  }
  parser.on("doctype", () => {
    throw new Error("Unexpected DOCTYPE")
  })
  parser.on("text", append)
  parser.on("cdata", append)
  parser.on("opentag", ({ local, uri }) => {
    if (!stack.length) {
      if (
        local !== "TrainingCenterDatabase" ||
        (uri &&
          !/^https?:\/\/www\.garmin\.com\/xmlschemas\/TrainingCenterDatabase\/v[12]$/.test(
            uri
          ))
      )
        throw new Error("Expected TCX")
      namespace = uri
      legacy = uri.endsWith("/v1")
    }
    if (stack.length >= 64) throw new Error("Too deeply nested")
    const extension =
      point &&
      stack[trackDepth + 1] === "Extensions" &&
      /^https?:\/\/www\.garmin\.com\/xmlschemas\/ActivityExtension\/v[12]$/.test(
        uri
      )
    const name =
      local.length <= 64 && (uri === namespace || extension) ? local : ""
    stack.push(name)
    text = point ? "" : undefined
    if (point) return
    if (name === "Lap" || name === "Transition") {
      if (lapPaths.has(path(stack.length))) lap++
    } else if (name === "Track") {
      const parent = path(-1)
      if (parent === "Courses/Course" || lapPaths.has(parent)) {
        track++
        trackDepth = stack.length
      }
    } else if (
      name === "Trackpoint" &&
      trackDepth &&
      stack.length === trackDepth + 1
    ) {
      if (rows.length >= 200000) throw new TcxLimitError()
      point = {
        row: rows.length + 1,
        track,
        lap: stack.at(-3) === "Course" ? undefined : lap,
      }
    }
  })
  parser.on("closetag", () => {
    if (point) {
      if (stack.length === trackDepth + 1) {
        if (
          !(
            Math.abs(Number(point.latitude)) <= 90 &&
            Math.abs(Number(point.longitude)) <= 180
          )
        ) {
          point.latitude = point.longitude = undefined
        }
        rows.push(point)
        point = undefined
      } else if (text !== undefined)
        read(point, stack.slice(trackDepth + 1).join("/"), text.trim(), legacy)
    }
    if (stack.length === trackDepth) trackDepth = 0
    stack.pop()
    text = undefined
  })
  parser.write(xml).close()
  return activityCsv(rows, headers, ["row", "lap", "track"])
}
