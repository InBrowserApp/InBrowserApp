import {
  gpxTimestamp,
  gpxTrackFeatures,
  writeGpxTracks,
  type GpxTrack,
  type GpxTrackPoint,
} from "@workspace/geospatial/gpx"
import { parseXml, xmlChildren } from "@workspace/geospatial/xml"

export { gpxTrackFeatures as mapFeatures }

function child(element: Element, name: string) {
  return xmlChildren(element, name)[0]
}

function value(element: Element | undefined, name: string) {
  return (element && child(element, name)?.textContent?.trim()) || undefined
}

function numeric(text?: string | null) {
  const n = text?.trim() ? Number(text) : Number.NaN
  return Number.isFinite(n) ? n : undefined
}

function number(element: Element | undefined, name: string) {
  return numeric(value(element, name))
}

function descendants(section: Element, names: readonly string[]) {
  return Array.from(
    section.getElementsByTagNameNS(section.namespaceURI, "*")
  ).filter((element) => names.includes(element.localName))
}

function readHeartRate(element: Element | undefined) {
  return number(element, "Value") ?? numeric(element?.textContent)
}

function trackSegments(
  track: Element,
  samples: { total: number; count: number }
) {
  const segments: GpxTrackPoint[][] = []
  let current: GpxTrackPoint[] | undefined
  for (const point of xmlChildren(track, "Trackpoint")) {
    const heartRate = readHeartRate(child(point, "HeartRateBpm"))
    if (heartRate && heartRate > 0) {
      samples.total += heartRate
      samples.count++
    }
    const position = child(point, "Position")
    const lat = number(position, "LatitudeDegrees")
    const lon = number(position, "LongitudeDegrees")
    if (
      lat === undefined ||
      lon === undefined ||
      Math.abs(lat) > 90 ||
      Math.abs(lon) > 180
    ) {
      current = undefined
      continue
    }

    if (!current) {
      current = []
      segments.push(current)
    }
    current.push({
      lat,
      lon,
      time: gpxTimestamp(value(point, "Time")),
      elevation: number(point, "AltitudeMeters"),
    })
  }
  return segments
}

function readLaps(laps: Element[]) {
  let distance: number | undefined
  let duration: number | undefined
  let heartRateTotal = 0
  let heartRateDuration = 0
  for (const lap of laps) {
    const meters = number(lap, "DistanceMeters")
    const seconds = number(lap, "TotalTimeSeconds")
    const heartRate = readHeartRate(child(lap, "AverageHeartRateBpm"))

    if (meters !== undefined && meters >= 0) distance = (distance ?? 0) + meters
    if (seconds !== undefined && seconds >= 0)
      duration = (duration ?? 0) + seconds
    if (seconds && seconds > 0 && heartRate && heartRate > 0) {
      heartRateTotal += heartRate * seconds
      heartRateDuration += seconds
    }
  }
  return {
    distance,
    duration,
    heartRate: heartRateDuration
      ? heartRateTotal / heartRateDuration
      : undefined,
  }
}

export function readTcx(xml: string) {
  const { documentElement: root } = parseXml(xml, "TrainingCenterDatabase")
  const tracks: GpxTrack[] = []
  const laps: Element[] = []
  const samples = { total: 0, count: 0 }

  function collect(element: Element) {
    const sections = xmlChildren(element, "Lap")
    laps.push(...sections)
    const sources = [element, ...sections]
    if (element.localName === "Transition") laps.push(element)
    tracks.push({
      name: value(element, "Name") ?? value(element, "Id"),
      segments: sources.flatMap((source) =>
        xmlChildren(source, "Track").flatMap((track) =>
          trackSegments(track, samples)
        )
      ),
    })
  }

  for (const section of [
    ...xmlChildren(root, "Activities"),
    ...xmlChildren(root, "History"),
  ]) {
    descendants(section, ["Activity", "Run", "Transition"]).forEach(collect)
  }
  for (const courses of xmlChildren(root, "Courses")) {
    descendants(courses, ["Course"]).forEach(collect)
  }
  if (!tracks.length) throw new Error("No TCX activities or courses")

  const segments = tracks.flatMap((track) => track.segments)
  const summary = readLaps(laps)
  return {
    ...summary,
    tracks,
    segments,
    gpsPoints: segments.reduce((count, points) => count + points.length, 0),
    heartRate:
      summary.heartRate ??
      (samples.count ? samples.total / samples.count : undefined),
  }
}

export function exportGpx(tracks: readonly GpxTrack[], name: string) {
  return writeGpxTracks(
    tracks.map((track) => ({ ...track, name: track.name ?? name }))
  )
}
