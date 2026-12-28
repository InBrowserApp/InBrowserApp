import { gpxTimestamp, writeGpxTracks } from "@workspace/geospatial/gpx"
type Point = { lat: number; lon: number; time: string }
type Data = Record<string, unknown>
export type Dates = { from: string; to: string }
export type Request = Dates & { file: File }
export type Result =
  | { error: "error" | "large" | "invalid" | "empty" | "noMatch" }
  | {
      gpx: Blob
      count: number
      segments: number
      first: string
      last: string
      skipped: number
      preview: Point[]
    }

function object(value: unknown): value is Data {
  return typeof value === "object" && value !== null
}
function timestamp(value: unknown) {
  if (typeof value !== "string") return
  const time = gpxTimestamp(value.replace(/([+-]\d\d)(\d\d)$/, "$1:$2"))
  if (!time || !/(?:Z|[+-]\d\d:\d\d)$/.test(time)) return
  return Date.parse(time)
}
function instant(sample: Data, start: number | undefined) {
  if (sample.time !== undefined) return timestamp(sample.time)
  const offset = sample.durationMinutesOffsetFromStartTime
  if (
    start === undefined ||
    !(
      typeof offset === "number" ||
      (typeof offset === "string" && /^\d+(?:\.\d+)?$/.test(offset))
    )
  )
    return
  const minutes = Number(offset)
  if (minutes < 0) return
  return start + Math.round(minutes * 60000)
}
const minTime = Date.parse("0001-01-01")
const maxTime = Date.parse("9999-12-31T23:59:59.999Z")
function point(sample: unknown, start: number | undefined): Point | undefined {
  if (!object(sample) || typeof sample.point !== "string") return
  const coords =
    /^(?:geo:)?([+-]?\d+(?:\.\d+)?)°?,\s*([+-]?\d+(?:\.\d+)?)°?$/.exec(
      sample.point.trim()
    )
  if (!coords) return
  const lat = Number(coords[1]),
    lon = Number(coords[2])
  const ms = instant(sample, start)
  if (
    Math.abs(lat) > 90 ||
    Math.abs(lon) > 180 ||
    ms === undefined ||
    !Number.isFinite(ms)
  )
    return
  if (ms < minTime || ms > maxTime) return
  return {
    lat,
    lon: lon === 180 ? -180 : lon,
    time: new Date(ms).toISOString(),
  }
}

export function convert(input: unknown, { from, to }: Dates): Result {
  const entries =
    object(input) && !Array.isArray(input) ? input.semanticSegments : input
  if (!Array.isArray(entries)) return { error: "invalid" }
  const segments: Point[][] = []
  const preview: Point[] = []
  let skipped = 0,
    count = 0,
    first = "",
    last = ""
  let hasPoints = false
  for (const entry of entries) {
    if (!object(entry) || entry.timelinePath === undefined) continue
    if (!Array.isArray(entry.timelinePath)) return { error: "invalid" }
    const start = timestamp(entry.startTime)
    let current: Point[] | undefined
    for (const raw of entry.timelinePath) {
      const p = point(raw, start)
      if (!p) {
        skipped++
        current = undefined
        continue
      }
      hasPoints = true
      const day = p.time.slice(0, 10)
      if (day < from || (to && day > to)) {
        current = undefined
        continue
      }
      if (!current) {
        current = []
        segments.push(current)
      }
      current.push(p)
      if (!first || p.time < first) first = p.time
      if (p.time > last) last = p.time
      if (preview.length < 5) preview.push(p)
      count++
    }
  }
  if (!count) return { error: hasPoints ? "noMatch" : "empty" }
  return {
    gpx: new Blob([writeGpxTracks([{ segments }])], {
      type: "application/gpx+xml",
    }),
    count,
    segments: segments.length,
    first,
    last,
    skipped,
    preview,
  }
}
