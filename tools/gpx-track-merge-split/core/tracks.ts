import {
  gpxChildren as children,
  gpxDistanceBetween,
  readGpxPosition,
  type GpxPoint,
} from "@workspace/geospatial/gpx"
import { escapeXml, parseXml } from "@workspace/geospatial/xml"
import type { Feature, LineString, Point } from "geojson"

type TrackPoint = { node: Element; position: GpxPoint; distance: number }
type Segment = { node: Element; points: TrackPoint[] }
type Track = {
  node: Element
  name?: string
  segments: Segment[]
  distance: number
}
type Source = { id: number; name: string; root: Element; tracks: Track[] }
type Cut = { segment: number; index: number; point: TrackPoint }

const gpx = "http://www.topografix.com/GPX/1/1"
const xmlns = "http://www.w3.org/2000/xmlns/"

function readSource(text: string, name: string, id: number): Source {
  const { documentElement: root } = parseXml(text, "gpx")
  if (root.namespaceURI !== gpx || root.getAttribute("version") !== "1.1")
    throw new Error("Expected GPX 1.1")
  const tracks = children(root, "trk")
    .map((track): Track => {
      let distance = 0
      const segments = children(track, "trkseg")
        .map((node): Segment => {
          const points: TrackPoint[] = []
          for (const point of children(node, "trkpt")) {
            const position = readGpxPosition(point)
            const previous = points.at(-1)
            if (previous)
              distance += gpxDistanceBetween(previous.position, position)
            points.push({ node: point, position, distance })
          }
          return { node, points }
        })
        .filter(({ points }) => points.length > 0)
      return {
        node: track,
        name: children(track, "name")[0]?.textContent?.trim(),
        segments,
        distance,
      }
    })
    .filter(({ segments }) => segments.length > 0)
  if (!tracks.length) throw new Error("No recorded tracks")
  return { id, name, root, tracks }
}

function nearestCut(track: Track, distance: number): Cut | undefined {
  if (!(distance > 0 && distance < track.distance)) return undefined
  let selected: Cut | undefined
  let bestDifference = Infinity
  for (const [segment, { points }] of track.segments.entries()) {
    for (const [index, point] of points.entries()) {
      if (point.distance <= 0 || point.distance >= track.distance) continue
      const difference = Math.abs(point.distance - distance)
      if (difference < bestDifference) {
        bestDifference = difference
        selected = { segment, index, point }
      }
    }
  }
  return selected
}

function partsAt(track: Track, cut: Cut): [Segment[], Segment[]] {
  const before = track.segments.slice(0, cut.segment)
  const after = track.segments.slice(cut.segment + 1)
  const segment = track.segments[cut.segment]!
  if (cut.index === 0) after.unshift(segment)
  else if (cut.index === segment.points.length - 1) before.push(segment)
  else {
    before.push({ ...segment, points: segment.points.slice(0, cut.index + 1) })
    after.unshift({ ...segment, points: segment.points.slice(cut.index) })
  }
  return [before, after]
}

function copyElement(xml: XMLDocument, node: Element, deep: boolean) {
  const copy = xml.importNode(node, deep)
  // Extension QName values can rely on namespace declarations higher in the source.
  const defaultNamespace = node.lookupNamespaceURI(null)
  if (defaultNamespace !== gpx)
    copy.setAttributeNS(xmlns, "xmlns", defaultNamespace ?? "")
  for (let parent = node.parentElement; parent; parent = parent.parentElement) {
    for (const attribute of Array.from(parent.attributes)) {
      if (
        attribute.prefix === "xmlns" &&
        !copy.hasAttributeNS(xmlns, attribute.localName)
      )
        copy.setAttributeNS(xmlns, attribute.name, attribute.value)
    }
  }
  return copy
}

function outputDocument() {
  const xml = document.implementation.createDocument(gpx, "gpx")
  xml.documentElement.setAttributeNS(xmlns, "xmlns", gpx)
  xml.documentElement.setAttribute("version", "1.1")
  xml.documentElement.setAttribute("creator", "InBrowser.App")
  return xml
}

function serializeElement(element: Element): string {
  // The parser builds only elements, text, and CDATA. Keep qualified names and
  // namespace declarations as written so extension QName values keep their scope.
  const attributes = Array.from(element.attributes, ({ name, value }) => {
    const escaped = escapeXml(value)
      .replaceAll("\t", "&#9;")
      .replaceAll("\n", "&#10;")
      .replaceAll("\r", "&#13;")
    return ` ${name}="${escaped}"`
  }).join("")
  const content = Array.from(element.childNodes, (child) =>
    child instanceof Element
      ? serializeElement(child)
      : escapeXml((child as Text).data).replaceAll("\r", "&#13;")
  ).join("")
  return `<${element.tagName}${attributes}>${content}</${element.tagName}>`
}

function serialize(xml: XMLDocument) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n${serializeElement(xml.documentElement)}\n`
}

function mergeGpx(sources: readonly Source[], name?: string) {
  const xml = outputDocument()
  for (const kind of ["wpt", "rte"]) {
    for (const source of sources) {
      for (const node of children(source.root, kind)) {
        xml.documentElement.append(copyElement(xml, node, true))
      }
    }
  }
  const tracks = sources.flatMap((source) => source.tracks)
  if (name === undefined) {
    for (const track of tracks)
      xml.documentElement.append(copyElement(xml, track.node, true))
  } else {
    const track = xml.createElementNS(gpx, "trk")
    const title = xml.createElementNS(gpx, "name")
    title.textContent = name
    track.append(title)
    for (const { segments } of tracks) {
      for (const { node } of segments)
        track.append(copyElement(xml, node, true))
    }
    xml.documentElement.append(track)
  }
  return serialize(xml)
}

function exportPart(track: Track, segments: Segment[]) {
  const xml = outputDocument()
  const copiedTrack = copyElement(xml, track.node, false)
  for (const child of Array.from(track.node.children)) {
    if (child.localName !== "trkseg")
      copiedTrack.append(xml.importNode(child, true))
  }
  for (const { node, points } of segments) {
    const segment = xml.importNode(node, false)
    for (const point of points) segment.append(xml.importNode(point.node, true))
    for (const extension of children(node, "extensions"))
      segment.append(xml.importNode(extension, true))
    copiedTrack.append(segment)
  }
  xml.documentElement.append(copiedTrack)
  return serialize(xml)
}

function splitGpx(track: Track, cut?: Cut) {
  const parts = cut
    ? partsAt(track, cut)
    : track.segments.map((segment) => [segment])
  return parts.map((segments) => exportPart(track, segments))
}

function mapFeatures(tracks: readonly Track[]): Feature<LineString | Point>[] {
  const segments = tracks.flatMap((track) => track.segments)
  return segments.map(({ points }) => {
    let reference = segments[0]!.points[0]!.position.lon
    const coordinates = points.map(({ position: { lon, lat } }) => {
      reference = lon + 360 * Math.round((reference - lon) / 360)
      return [reference, lat]
    })
    return {
      type: "Feature",
      geometry:
        coordinates.length === 1
          ? { type: "Point", coordinates: coordinates[0]! }
          : { type: "LineString", coordinates },
      properties: null,
    }
  })
}

export { mapFeatures, mergeGpx, nearestCut, readSource, splitGpx }
export type { Source, Track }
