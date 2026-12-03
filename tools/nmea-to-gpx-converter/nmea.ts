import type { GpxTrackPoint } from "@workspace/geospatial/gpx"

const hour = 3_600_000
const day = 24 * hour
const diagnosticLimit = 20
type Fix = {
  latitude: number
  longitude: number
  clock: number
  date?: number
  elevation?: number
  line: number
}
type DiagnosticKind =
  | "invalidFix"
  | "checksum"
  | "malformed"
  | "gap"
  | "backward"
type Diagnostic = { kind: DiagnosticKind; line: number; seconds?: number }

export type Conversion = {
  segments: GpxTrackPoint[][]
  points: number
  hasDates: boolean
  diagnostics: Diagnostic[]
  issueCount: number
}

function timeOfDay(text: string) {
  const fields = /^(\d{2})(\d{2})(\d{2})(?:\.(\d+))?$/.exec(text)
  if (!fields) return undefined
  const hours = Number(fields[1])
  const minutes = Number(fields[2])
  const seconds = Number(fields[3])
  if (hours > 23 || minutes > 59 || seconds > 59) return undefined
  return (
    hours * hour +
    minutes * 60_000 +
    seconds * 1000 +
    Number((fields[4] ?? "").padEnd(3, "0").slice(0, 3))
  )
}

function calendarDate(text: string) {
  if (!/^\d{6}$/.test(text)) return undefined
  const date = Number(text.slice(0, 2))
  const month = Number(text.slice(2, 4))
  const year = Number(text.slice(4))
  const epoch = Date.UTC(year < 80 ? year + 2000 : year + 1900, month - 1, date)
  const resolved = new Date(epoch)
  return resolved.getUTCMonth() === month - 1 && resolved.getUTCDate() === date
    ? epoch
    : undefined
}

function coordinate(text: string, direction: string, axis: "lat" | "lon") {
  const degreeDigits = axis === "lat" ? 2 : 3
  const limit = axis === "lat" ? 90 : 180
  const directions = axis === "lat" ? ["N", "S"] : ["E", "W"]
  if (!directions.includes(direction)) return NaN

  const [integer, fractional] = text.split(".")
  if (integer?.length !== degreeDigits + 2 || !/^\d+(?:\.\d+)?$/.test(text))
    return NaN
  const degrees = Number(integer.slice(0, degreeDigits))
  const minutes = Number(`${integer.slice(degreeDigits)}.${fractional ?? "0"}`)
  const point = degrees + minutes / 60
  if (minutes >= 60 || point > limit) return NaN
  return direction === directions[0] ? point : -point
}

function checksum(body: string) {
  let value = 0
  for (let index = 0; index < body.length; index++)
    value ^= body.charCodeAt(index)
  return value
}

function readFix(
  sentence: string,
  rmc: boolean,
  line: number
): Fix | DiagnosticKind {
  const [body = "", check] = sentence.trim().split("*")
  if (check !== undefined) {
    const hex = /^([0-9a-f]{2})(?:\s|$)/i.exec(check)
    if (!hex || Number.parseInt(hex[1]!, 16) !== checksum(body))
      return "checksum"
  }
  const fields = body.split(",").map((field) => field.trim())
  const validity = fields[rmc ? 2 : 6]
  if (rmc ? validity === "V" : validity === "0") return "invalidFix"
  if (rmc ? validity !== "A" : !/^[1-9]\d*$/.test(validity ?? ""))
    return "malformed"

  const offset = rmc ? 3 : 2
  const latitude = coordinate(
    fields[offset] ?? "",
    fields[offset + 1] ?? "",
    "lat"
  )
  const longitude = coordinate(
    fields[offset + 2] ?? "",
    fields[offset + 3] ?? "",
    "lon"
  )
  const clock = timeOfDay(fields[1] ?? "")
  if (
    clock === undefined ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  )
    return "malformed"

  const rawDate = rmc ? fields[9] : undefined
  const date = rawDate ? calendarDate(rawDate) : undefined
  if (rawDate && date === undefined) return "malformed"
  const rawElevation = rmc || fields[10] !== "M" ? "" : (fields[9] ?? "")
  const elevation = /^-?\d+(?:\.\d+)?$/.test(rawElevation)
    ? Number(rawElevation)
    : NaN
  return {
    latitude,
    longitude,
    clock,
    date,
    elevation: Number.isFinite(elevation) ? elevation : undefined,
    line,
  }
}

function crossedMidnight(before: number, after: number) {
  return before >= 18 * hour && after < 6 * hour
}

function initialDate(fixes: Fix[]) {
  const anchor = fixes.findIndex(({ date }) => date !== undefined)
  if (anchor === -1) return undefined
  let date = fixes[anchor]!.date!
  for (let index = anchor; index > 0; index--) {
    if (crossedMidnight(fixes[index - 1]!.clock, fixes[index]!.clock))
      date -= day
  }
  return date
}

function appendFix(fixes: Fix[], fix: Fix) {
  const previous = fixes.at(-1)
  if (
    previous?.clock === fix.clock &&
    (previous.date === undefined ||
      fix.date === undefined ||
      previous.date === fix.date) &&
    Math.abs(previous.latitude - fix.latitude) <= 0.000015 &&
    Math.abs(previous.longitude - fix.longitude) <= 0.000015
  ) {
    previous.date ??= fix.date
    previous.elevation ??= fix.elevation
  } else {
    fixes.push(fix)
  }
}

export function convertNmea(source: string, gapSeconds: number): Conversion {
  const diagnostics: Diagnostic[] = []
  const timeIssues: Diagnostic[] = []
  let issueCount = 0
  const report = (kind: DiagnosticKind, line: number, seconds?: number) => {
    issueCount++
    const group = seconds === undefined ? diagnostics : timeIssues
    if (group.length < diagnosticLimit) group.push({ kind, line, seconds })
  }

  const fixes: Fix[] = []
  for (const [index, text] of source.split(/\r\n|\n|\r/).entries()) {
    const line = index + 1
    for (const match of text.matchAll(/\$([A-Z0-9]{2}(RMC|GGA),[^$]*)/gi)) {
      const fix = readFix(match[1]!, match[2]!.toUpperCase() === "RMC", line)
      if (typeof fix === "string") report(fix, line)
      else appendFix(fixes, fix)
    }
  }

  const date = initialDate(fixes)
  let currentDay = date ?? 0
  let previous: Fix | undefined
  let previousTime: number | undefined
  const segments: GpxTrackPoint[][] = []
  let segment: GpxTrackPoint[] = []
  let points = 0
  for (const fix of fixes) {
    if (fix.date !== undefined) currentDay = fix.date
    else if (previous && crossedMidnight(previous.clock, fix.clock))
      currentDay += day
    const timestamp = currentDay + fix.clock
    if (previousTime !== undefined) {
      const elapsed = (timestamp - previousTime) / 1000
      if (elapsed < 0 || elapsed > gapSeconds) {
        report(elapsed < 0 ? "backward" : "gap", fix.line, Math.abs(elapsed))
        segments.push(segment)
        segment = []
      }
    }
    segment.push({
      lat: fix.latitude,
      lon: fix.longitude,
      elevation: fix.elevation,
      time: date !== undefined ? new Date(timestamp).toISOString() : undefined,
    })
    previous = fix
    previousTime = timestamp
    points++
  }
  if (segment.length) segments.push(segment)
  const earliest = diagnostics
    .concat(timeIssues)
    .sort((a, b) => a.line - b.line)
    .slice(0, diagnosticLimit)
  return {
    segments,
    points,
    hasDates: date !== undefined,
    diagnostics: earliest,
    issueCount,
  }
}
