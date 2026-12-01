import { gpxTimestamp } from "@workspace/geospatial/gpx"
import { escapeXml, parseXml, xmlChildren } from "@workspace/geospatial/xml"
import { formatCoordinate, type Item, type Point, type Segment } from "./model"

const gx = "http://www.google.com/kml/ext/2.2"

function text(
  element: Element,
  name: string,
  namespace = element.namespaceURI
) {
  return xmlChildren(element, name, namespace)[0]?.textContent?.trim() ?? ""
}

function coordinate(parts: string[], keepElevation: boolean): Point {
  const [lon, lat, elevation] = parts.map(Number)
  if (
    parts.length < 2 ||
    parts.length > 3 ||
    parts.some((part) => !part.trim() || !Number.isFinite(Number(part))) ||
    Math.abs(lon!) > 180 ||
    Math.abs(lat!) > 90
  ) {
    throw new Error("Invalid KML coordinates")
  }
  return {
    lon: lon!,
    lat: lat!,
    elevation: keepElevation ? elevation : undefined,
  }
}

function readPlacemark(mark: Element): Item[] {
  const namespace = mark.namespaceURI
  const name = text(mark, "name")
  const stamp = xmlChildren(mark, "TimeStamp")[0]
  const time = stamp ? gpxTimestamp(text(stamp, "when")) : undefined
  const extended = xmlChildren(mark, "ExtendedData")[0]
  const type = extended
    ? xmlChildren(extended, "Data").find(
        (field) => field.getAttribute("name") === "gpxType"
      )
    : undefined
  const marked = type ? text(type, "value") : ""
  const tracks: Segment[] = []
  const waypoints: Item[] = []

  function walk(geometry: Element, inheritedAltitude = "") {
    const geometryNamespace = geometry.namespaceURI
    if (geometryNamespace !== namespace && geometryNamespace !== gx) return
    const altitude =
      text(geometry, "altitudeMode", namespace) ||
      text(geometry, "altitudeMode", gx) ||
      inheritedAltitude
    const keepElevation = altitude === "absolute"
    const kind = geometry.localName
    if (kind === "Track") {
      const times = xmlChildren(geometry, "when", namespace)
      const points = xmlChildren(geometry, "coord", geometryNamespace).flatMap(
        (node, index) => {
          const raw = node.textContent?.trim()
          return raw
            ? [
                {
                  ...coordinate(raw.split(/\s+/), keepElevation),
                  time: gpxTimestamp(times[index]?.textContent),
                },
              ]
            : []
        }
      )
      if (points.length) tracks.push(points)
    } else if (kind === "MultiTrack") {
      for (const part of xmlChildren(geometry, "Track", geometryNamespace))
        walk(part, altitude)
    } else if (geometryNamespace === namespace) {
      if (kind === "Point" || kind === "LineString") {
        const raw = text(geometry, "coordinates")
        if (!raw) return
        const points = raw
          .split(/\s+/)
          .map((tuple) => coordinate(tuple.split(","), keepElevation))
        if (kind === "LineString") {
          tracks.push(points)
        } else {
          if (points.length !== 1) throw new Error("Invalid KML point")
          const point = { ...points[0]!, time }
          if (marked === "route" || marked === "track") tracks.push([point])
          else waypoints.push({ kind: "waypoint", name, segments: [[point]] })
        }
      } else if (kind === "MultiGeometry") {
        for (const child of geometry.children) walk(child, altitude)
      }
    }
  }

  for (const child of mark.children) walk(child)
  if (tracks.length)
    waypoints.push({
      kind: marked === "route" ? "route" : "track",
      name,
      segments: tracks,
    })
  return waypoints
}

export function readKml(input: string) {
  const xml = parseXml(input, "kml")
  return Array.from(
    xml.getElementsByTagNameNS(xml.documentElement.namespaceURI, "Placemark")
  ).flatMap(readPlacemark)
}

function coordinates({ lon, lat, elevation }: Point, separator: string) {
  const location = [formatCoordinate(lon), formatCoordinate(lat)]
  if (elevation !== undefined) location.push(formatCoordinate(elevation))
  return location.join(separator)
}

function geometry(segment: Segment, timed: boolean) {
  const elevations = segment.filter(
    ({ elevation }) => elevation !== undefined
  ).length
  if (
    timed &&
    segment.every(({ time }) => time) &&
    (elevations === 0 || elevations === segment.length)
  ) {
    const mode = elevations ? "absolute" : "clampToGround"
    const times = segment
      .map(({ time }) => `<when>${escapeXml(time)}</when>`)
      .join("")
    const coords = segment
      .map(
        (point) =>
          `<gx:coord>${coordinates({ ...point, elevation: point.elevation ?? 0 }, " ")}</gx:coord>`
      )
      .join("")
    return `<gx:Track><altitudeMode>${mode}</altitudeMode>${times}${coords}</gx:Track>`
  }

  const tag = segment.length === 1 ? "Point" : "LineString"
  const altitude = elevations ? "<altitudeMode>absolute</altitudeMode>" : ""
  return `<${tag}>${altitude}<coordinates>${segment.map((point) => coordinates(point, ",")).join(" ")}</coordinates></${tag}>`
}

function placemark({ kind, name, segments }: Item) {
  const parts = segments.map((segment) =>
    geometry(segment, kind !== "waypoint")
  )
  const container = parts.every((part) => part.startsWith("<gx:Track>"))
    ? "gx:MultiTrack"
    : "MultiGeometry"
  const time =
    segments.length === 1 && segments[0]!.length === 1
      ? segments[0]![0]!.time
      : undefined
  return [
    "    <Placemark>",
    name ? `      <name>${escapeXml(name)}</name>` : "",
    time ? `      <TimeStamp><when>${escapeXml(time)}</when></TimeStamp>` : "",
    kind === "waypoint"
      ? ""
      : `      <ExtendedData><Data name="gpxType"><value>${kind}</value></Data></ExtendedData>`,
    ...(parts.length === 1
      ? [`      ${parts[0]}`]
      : [
          `      <${container}>`,
          ...parts.map((part) => `        ${part}`),
          `      </${container}>`,
        ]),
    "    </Placemark>",
  ]
    .filter(Boolean)
    .join("\n")
}

export function writeKml(items: Item[]) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:gx="${gx}">`,
    "  <Document>",
    ...items.map(placemark),
    "  </Document>",
    "</kml>",
  ].join("\n")
}
