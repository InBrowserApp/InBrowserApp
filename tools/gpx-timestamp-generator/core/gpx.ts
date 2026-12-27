import { SaxesParser } from "saxes"
import { gpxDistanceBetween, type GpxPoint } from "@workspace/geospatial/gpx"

type Point = {
  start: number
  end: number
  prefix: string
  closed: boolean
  distance: number
}
export type Track = {
  xml: string
  points: Point[]
  distance: number
  replace: boolean
}
export class TrackLimitError extends Error {}

function coordinate(value: string | undefined, limit: number) {
  const text = value?.trim()
  if (
    !text ||
    !/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ||
    Math.abs(Number(text)) > limit
  )
    throw new Error("Invalid GPX coordinates")
  return Number(text)
}

// Record only the spans that need editing, keeping vendor extensions and other XML intact.
export function readTrack(xml: string): Track {
  const parser = new SaxesParser({ xmlns: true })
  const path: string[] = []
  const points: Point[] = []
  let namespace = "",
    distance = 0,
    replace = false
  let previous: GpxPoint | undefined
  let point: Point | undefined
  let hasTime = false
  parser.on("doctype", () => {
    throw new Error("Unsupported doctype")
  })
  parser.on("opentag", (tag) => {
    if (!path.length) {
      if (
        tag.local !== "gpx" ||
        ![
          "",
          "http://www.topografix.com/GPX/1/0",
          "http://www.topografix.com/GPX/1/1",
        ].includes(tag.uri)
      )
        throw new Error("Invalid GPX")
      namespace = tag.uri
    }
    path.push(tag.uri === namespace ? tag.local : "")
    if (path.length === 3 && path.join("/") === "gpx/trk/trkseg")
      previous = undefined
    if (path.length === 4 && path.join("/") === "gpx/trk/trkseg/trkpt") {
      if (points.length >= 200000) throw new TrackLimitError()
      const position = {
        lat: coordinate(tag.attributes.lat?.value, 90),
        lon: coordinate(tag.attributes.lon?.value, 180),
      }
      if (previous) {
        const step = gpxDistanceBetween(previous, position)
        // Equivalent longitudes at the poles and date line can differ by roundoff.
        if (step > 1e-6) distance += step
      }
      previous = position
      const end = parser.position
      point = {
        start: tag.isSelfClosing ? end - 2 : end,
        end,
        prefix: tag.name.slice(0, -tag.local.length),
        closed: tag.isSelfClosing,
        distance,
      }
      points.push(point)
      hasTime = false
    }
    if (point && path.length === 5 && path[4] === "time") {
      if (hasTime) throw new Error("Invalid duplicate time")
      replace = hasTime = true
      point.start = xml.lastIndexOf("<", parser.position - 1)
    }
  })
  parser.on("closetag", () => {
    if (point && path.length === 5) {
      if (path[4] === "ele" && !hasTime)
        point.start = point.end = parser.position
      if (path[4] === "time") point.end = parser.position
    }
    if (path.length === 4) point = undefined
    path.pop()
  })
  parser.write(xml).close()
  return { xml, points, distance, replace }
}
export function exportGpx(track: Track, start: number, duration: number) {
  const parts: string[] = []
  let offset = 0
  for (const p of track.points) {
    const time = new Date(
      start + Math.round(duration * (p.distance / track.distance))
    ).toISOString()
    const tag = p.prefix + "time"
    parts.push(
      track.xml.slice(offset, p.start),
      p.closed ? ">" : "",
      "<" + tag + ">" + time + "</" + tag + ">",
      p.closed ? "</" + p.prefix + "trkpt>" : ""
    )
    offset = p.end
  }
  parts.push(track.xml.slice(offset))
  return parts
    .join("")
    .replace(
      /^(\uFEFF?<\?xml\s[^?]*?\bencoding\s*=\s*)(["'])[^"']+\2/i,
      "$1$2UTF-8$2"
    )
}
