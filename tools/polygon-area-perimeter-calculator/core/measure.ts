import { featuresOf, parseWgs84GeoJson } from "@workspace/geospatial/geojson"
import geographiclib from "geographiclib-geodesic"
import type { Feature, Geometry, Polygon, Position } from "geojson"

type Measurements = {
  area: number
  perimeter: number
  features: Feature<Polygon>[]
}

const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

function readCoordinates(text: string): Position[][][] {
  const points: Position[] = []
  for (const row of text.split(/\r?\n/)) {
    const line = row.trim()
    if (!line) continue
    const fields = line.split(/[\s,，;]+/)
    if (fields.length !== 2 || !fields.every((field) => decimal.test(field)))
      throw new Error("Invalid coordinate pair")
    const latitude = Number(fields[0])
    const longitude = Number(fields[1])
    if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180)
      throw new Error("Coordinate outside WGS 84")
    points.push([longitude, latitude])
  }
  if (new Set(points.map((point) => point.join(","))).size < 3)
    throw new Error("Polygon needs three distinct points")
  return [[points.concat([points[0]!])]]
}

function polygonsOf(geometry: Geometry | null): Position[][][] {
  switch (geometry?.type) {
    case "Polygon":
      return geometry.coordinates.length ? [geometry.coordinates] : []
    case "MultiPolygon":
      return geometry.coordinates
    case "GeometryCollection":
      return geometry.geometries.flatMap(polygonsOf)
    default:
      return []
  }
}

function ringMetrics(ring: Position[]) {
  const accumulator = geographiclib.Geodesic.WGS84.Polygon(false)
  for (const [longitude, latitude] of ring.slice(0, -1))
    accumulator.AddPoint(latitude!, longitude!)
  const { area, perimeter } = accumulator.Compute(false, true)
  return { area: Math.abs(area!), perimeter }
}

function unwrapRing(ring: Position[], reference: number): Position[] {
  return ring.map(([longitude, latitude]) => {
    // Keep adjacent vertices together at the antimeridian.
    reference = longitude! + 360 * Math.round((reference - longitude!) / 360)
    return [reference, latitude!]
  })
}

function previewPolygon(
  [outer, ...holes]: Position[][],
  center: number
): Feature<Polygon> {
  const boundary = unwrapRing(outer!, center)
  const shellLongitude = boundary[0]![0]!
  return {
    type: "Feature",
    geometry: {
      type: "Polygon",
      coordinates: [
        boundary,
        ...holes.map((hole) => unwrapRing(hole, shellLongitude)),
      ],
    },
    properties: null,
  }
}

function measurePolygons(text: string): Measurements {
  const polygons = text.trimStart().startsWith("{")
    ? featuresOf(parseWgs84GeoJson(text)).flatMap(({ geometry }) =>
        polygonsOf(geometry)
      )
    : readCoordinates(text)
  if (!polygons.length) throw new Error("No polygons")
  let area = 0
  let perimeter = 0
  for (const [outer, ...holes] of polygons) {
    const boundary = ringMetrics(outer!)
    let measuredArea = boundary.area
    perimeter += boundary.perimeter
    for (const hole of holes) {
      const inner = ringMetrics(hole)
      measuredArea -= inner.area
      perimeter += inner.perimeter
    }
    if (measuredArea < 0) throw new Error("Holes exceed outer ring")
    area += measuredArea
  }
  const center = polygons[0]![0]![0]![0]!
  return {
    area,
    perimeter,
    features: polygons.map((polygon) => previewPolygon(polygon, center)),
  }
}

export { measurePolygons }
export type { Measurements }
