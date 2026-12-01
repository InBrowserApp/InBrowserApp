import {
  gpxChildren as children,
  readGpxPosition,
} from "@workspace/geospatial/gpx"
import { parseXml } from "@workspace/geospatial/xml"
import { writeCsv } from "@workspace/record-csv"

import {
  columns,
  type PointRow,
  type PointType,
  type PointGroup,
} from "./columns"

function text(node: Element, field: string) {
  return children(node, field)[0]?.textContent?.trim() || undefined
}

function row(
  node: Element,
  type: PointType,
  pointIndex: number,
  group?: PointGroup
): PointRow {
  const { lat, lon, elevation } = readGpxPosition(node)
  return {
    ...group,
    type,
    latitude: lat,
    longitude: lon,
    elevation,
    time: text(node, "time"),
    name: text(node, "name"),
    pointIndex,
  }
}

export function readPoints(xml: string): PointRow[] {
  const { documentElement: root } = parseXml(xml, "gpx")
  const namespace = root.namespaceURI
  if (
    namespace &&
    namespace !== "http://www.topografix.com/GPX/1/1" &&
    namespace !== "http://www.topografix.com/GPX/1/0"
  )
    throw new Error("Invalid GPX namespace")
  const result: PointRow[] = []
  let track = 0,
    route = 0,
    waypoint = 0
  for (const node of root.children) {
    if (node.namespaceURI !== namespace) continue
    if (node.localName === "wpt") result.push(row(node, "waypoint", ++waypoint))
    if (node.localName === "rte") {
      route++
      const routeName = text(node, "name")
      for (const [index, point] of children(node, "rtept").entries())
        result.push(row(point, "routepoint", index + 1, { route, routeName }))
    }
    if (node.localName === "trk") {
      track++
      const trackName = text(node, "name")
      for (const [segment, group] of children(node, "trkseg").entries()) {
        for (const [index, point] of children(group, "trkpt").entries())
          result.push(
            row(point, "trackpoint", index + 1, {
              track,
              trackName,
              segment: segment + 1,
            })
          )
      }
    }
  }
  return result
}

export function pointsToCsv(rows: readonly PointRow[]) {
  return writeCsv(
    columns.map(({ header }) => header),
    rows.map((point) => columns.map(({ key }) => point[key] ?? "")),
    /^(?:[\t\r\n]|\s*[=+\-@＝＋－＠])/u
  )
}
