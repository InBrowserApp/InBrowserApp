import {
  gpxChildren as children,
  gpxDistanceBetween,
  readGpxPosition,
  type GpxPoint,
} from "@workspace/geospatial/gpx"
import { parseXml } from "@workspace/geospatial/xml"
import type { Feature } from "geojson"

type RecordedPoint = GpxPoint & {
  distance: number
  time?: string
}

type Path = {
  kind: "track" | "route"
  name?: string
  segments: RecordedPoint[][]
  distance: number
}

type Trim = {
  kind: Path["kind"]
  segments: RecordedPoint[][]
  distance: number
}

const timePattern =
  /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))?$/

function readTime(element: Element) {
  const time = children(element, "time")[0]?.textContent?.trim()
  if (!time || !timePattern.test(time) || time.startsWith("0000"))
    return undefined
  const date = new Date(time.slice(0, 10))
  return date.getUTCDate() === Number(time.slice(8, 10)) ? time : undefined
}

function readPaths(text: string): Path[] {
  const root = parseXml(text, "gpx").documentElement
  const paths: Path[] = []

  function readPath(node: Element, kind: Path["kind"], sections: Element[]) {
    const pointTag = kind === "track" ? "trkpt" : "rtept"
    let distance = 0
    const segments: RecordedPoint[][] = []
    for (const section of sections) {
      const segment: RecordedPoint[] = []
      const start = distance
      for (const element of children(section, pointTag)) {
        const point = readGpxPosition(element)
        const lon = point.lon === 180 ? -180 : point.lon
        const previous = segment.at(-1)
        const position = { ...point, lon }
        if (previous) distance += gpxDistanceBetween(previous, position)
        segment.push({ ...position, distance, time: readTime(element) })
      }
      if (distance > start) segments.push(segment)
    }
    if (distance > 0) {
      paths.push({
        kind,
        name: children(node, "name")[0]?.textContent?.trim(),
        segments,
        distance,
      })
    }
  }

  for (const track of children(root, "trk")) {
    readPath(track, "track", children(track, "trkseg"))
  }
  for (const route of children(root, "rte")) {
    readPath(route, "route", [route])
  }
  return paths
}

function trimPath(path: Path, start: number, end: number): Trim {
  const limit = path.distance - end
  let distance = 0
  const segments: RecordedPoint[][] = []
  for (const segment of path.segments) {
    const kept = segment.filter(
      (point) => point.distance >= start && point.distance <= limit
    )
    const first = kept[0]
    const last = kept.at(-1)
    if (first && last && last.distance > first.distance) {
      distance += last.distance - first.distance
      segments.push(kept)
    }
  }
  return { kind: path.kind, segments, distance }
}

function mapFeatures({ segments }: Trim): Feature[] {
  if (!segments.length) return []
  const center = segments[0]![0]!.lon
  const lines = segments.map((segment) => {
    let reference = center
    return segment.map(({ lon, lat }) => {
      reference = lon + 360 * Math.round((reference - lon) / 360)
      return [reference, lat]
    })
  })
  const features: Feature[] = lines.map((coordinates) => ({
    type: "Feature",
    geometry: { type: "LineString", coordinates },
    properties: null,
  }))
  for (const coordinates of [lines[0]![0]!, lines.at(-1)!.at(-1)!]) {
    features.push({
      type: "Feature",
      geometry: { type: "Point", coordinates },
      properties: null,
    })
  }
  return features
}

const decimal = new Intl.NumberFormat("en", {
  useGrouping: false,
  maximumFractionDigits: 20,
})

function exportGpx(
  { kind, segments }: Trim,
  options: { removeTime: boolean; removeElevation: boolean }
) {
  const isTrack = kind === "track"
  const container = isTrack ? "trk" : "rte"
  const point = isTrack ? "trkpt" : "rtept"
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App">',
    `  <${container}>`,
  ]
  for (const segment of segments) {
    if (isTrack) lines.push("    <trkseg>")
    const indent = isTrack ? "      " : "    "
    for (const { lat, lon, time, elevation } of segment) {
      const fields = [
        !options.removeElevation && elevation !== undefined
          ? `<ele>${decimal.format(elevation)}</ele>`
          : "",
        !options.removeTime && time ? `<time>${time}</time>` : "",
      ].join("")
      lines.push(
        `${indent}<${point} lat="${decimal.format(lat)}" lon="${decimal.format(lon)}">${fields}</${point}>`
      )
    }
    if (isTrack) lines.push("    </trkseg>")
  }
  lines.push(`  </${container}>`, "</gpx>", "")
  return lines.join("\n")
}

export { exportGpx, mapFeatures, readPaths, trimPath }
export type { Path }
