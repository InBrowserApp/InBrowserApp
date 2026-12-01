import {
  gpxChildren as children,
  gpxTimestamp,
  readGpxPosition,
} from "@workspace/geospatial/gpx"
import { escapeXml, parseXml } from "@workspace/geospatial/xml"
import { formatCoordinate, type Item, type Point } from "./model"

function readPoint(element: Element): Point {
  return {
    ...readGpxPosition(element),
    time: gpxTimestamp(children(element, "time")[0]?.textContent),
  }
}

const readName = (element: Element) =>
  children(element, "name")[0]?.textContent?.trim() ?? ""

export function readGpx(text: string): Item[] {
  const root = parseXml(text, "gpx").documentElement
  const waypoints = children(root, "wpt").map((node): Item => ({
    kind: "waypoint",
    name: readName(node),
    segments: [[readPoint(node)]],
  }))
  const routes = children(root, "rte").map((node): Item => ({
    kind: "route",
    name: readName(node),
    segments: [children(node, "rtept").map(readPoint)],
  }))
  const tracks = children(root, "trk").map((node): Item => ({
    kind: "track",
    name: readName(node),
    segments: children(node, "trkseg").map((segment) =>
      children(segment, "trkpt").map(readPoint)
    ),
  }))
  return [...waypoints, ...routes, ...tracks].flatMap((item) => {
    const segments = item.segments.filter((segment) => segment.length)
    return segments.length ? [{ ...item, segments }] : []
  })
}

function pointXml(point: Point, tag: string, indent: string, name = "") {
  const { lat, lon, elevation, time } = point
  const fields = [
    elevation === undefined ? "" : `<ele>${formatCoordinate(elevation)}</ele>`,
    time ? `<time>${escapeXml(time)}</time>` : "",
    name ? `<name>${escapeXml(name)}</name>` : "",
  ].join("")
  return `${indent}<${tag} lat="${formatCoordinate(lat)}" lon="${formatCoordinate(lon === 180 ? -180 : lon)}">${fields}</${tag}>`
}

export function writeGpx(items: Item[]) {
  const waypoints: string[] = []
  const routes: string[] = []
  const tracks: string[] = []
  for (const { kind, name, segments } of items) {
    const label = name ? [`    <name>${escapeXml(name)}</name>`] : []
    if (kind === "waypoint") {
      waypoints.push(pointXml(segments[0]![0]!, "wpt", "  ", name))
    } else if (kind === "route") {
      for (const segment of segments) {
        routes.push("  <rte>", ...label)
        for (const point of segment)
          routes.push(pointXml(point, "rtept", "    "))
        routes.push("  </rte>")
      }
    } else {
      tracks.push("  <trk>", ...label)
      for (const segment of segments) {
        tracks.push("    <trkseg>")
        for (const point of segment)
          tracks.push(pointXml(point, "trkpt", "      "))
        tracks.push("    </trkseg>")
      }
      tracks.push("  </trk>")
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App">',
    ...waypoints,
    ...routes,
    ...tracks,
    "</gpx>",
  ].join("\n")
}
