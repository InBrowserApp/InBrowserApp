import { featuresOf, parseWgs84GeoJson } from "@workspace/geospatial/geojson"
import type { FeatureCollection, Geometry, Position } from "geojson"

export type Collection = FeatureCollection<Geometry | null>
export type DrawType = "point" | "line" | "polygon"

type Part = Readonly<{
  points: readonly Position[]
  minimum: number
  ring: boolean
  update: (points: Position[]) => Geometry
}>

export function readCollection(text: string): Collection {
  const value = parseWgs84GeoJson(text)
  return value.type === "FeatureCollection"
    ? value
    : { type: "FeatureCollection", features: featuresOf(value) }
}

export function replace<T>(items: readonly T[], index: number, value: T): T[] {
  return items.map((item, current) => (current === index ? value : item))
}

function ringPart(
  points: Position[],
  update: (ring: Position[]) => Geometry
): Part {
  return {
    points: points.slice(0, -1),
    minimum: 3,
    ring: true,
    update: (vertices) => update([...vertices, vertices[0]!]),
  }
}

export function geometryParts(geometry: Geometry | null): Part[] {
  if (!geometry) return []
  switch (geometry.type) {
    case "Point":
      return geometry.coordinates.length
        ? [
            {
              points: [geometry.coordinates],
              minimum: 1,
              ring: false,
              update: (points) => ({
                ...geometry,
                bbox: undefined,
                coordinates: points[0]!,
              }),
            },
          ]
        : []
    case "MultiPoint":
    case "LineString":
      return geometry.coordinates.length
        ? [
            {
              points: geometry.coordinates,
              minimum: geometry.type === "LineString" ? 2 : 1,
              ring: false,
              update: (coordinates) => ({
                ...geometry,
                bbox: undefined,
                coordinates,
              }),
            },
          ]
        : []
    case "MultiLineString":
      return geometry.coordinates.map((points, index) => ({
        points,
        minimum: 2,
        ring: false,
        update: (vertices) => ({
          ...geometry,
          bbox: undefined,
          coordinates: replace(geometry.coordinates, index, vertices),
        }),
      }))
    case "Polygon":
      return geometry.coordinates.map((points, index) =>
        ringPart(points, (ring) => ({
          ...geometry,
          bbox: undefined,
          coordinates: replace(geometry.coordinates, index, ring),
        }))
      )
    case "MultiPolygon":
      return geometry.coordinates.flatMap((polygon, polygonIndex) =>
        polygon.map((points, ringIndex) =>
          ringPart(points, (ring) => ({
            ...geometry,
            bbox: undefined,
            coordinates: replace(
              geometry.coordinates,
              polygonIndex,
              replace(polygon, ringIndex, ring)
            ),
          }))
        )
      )
    case "GeometryCollection":
      return geometry.geometries.flatMap((child, index) =>
        geometryParts(child).map((part) => ({
          ...part,
          update: (points) => ({
            ...geometry,
            bbox: undefined,
            geometries: replace(
              geometry.geometries,
              index,
              part.update(points)
            ),
          }),
        }))
      )
  }
}

const minimumPoints = { point: 1, line: 2, polygon: 3 }

export function drawingGeometry(type: DrawType, points: Position[]): Geometry {
  if (points.length === 1) return { type: "Point", coordinates: points[0]! }
  if (type === "polygon" && points.length >= minimumPoints.polygon) {
    const first = points[0]!
    const last = points.at(-1)!
    const closed = first[0] === last[0] && first[1] === last[1]
    return {
      type: "Polygon",
      coordinates: [closed ? points : [...points, first]],
    }
  }
  return { type: "LineString", coordinates: points }
}

export function midpoint(start: Position, end: Position): Position {
  return start.map((value, index) => {
    const other = end[index]
    return other === undefined ? value : value / 2 + other / 2
  })
}

function signedArea(points: Position[]) {
  const [lon, lat] = points[0] ?? [0, 0]
  let area = 0
  for (let i = 2; i < points.length; i++) {
    const [x, y] = points[i - 1]!
    const [nextX, nextY] = points[i]!
    area += (x! - lon!) * (nextY! - lat!) - (nextX! - lon!) * (y! - lat!)
  }
  return area
}

export function canFinishDrawing(type: DrawType, points: Position[]) {
  return (
    new Set(points.map((point) => point.join(","))).size >=
      minimumPoints[type] &&
    (type !== "polygon" || signedArea(points) !== 0)
  )
}

function orientRings(rings: Position[][]) {
  return rings.map((ring, index) => {
    const area = signedArea(ring)
    const wrongDirection = index === 0 ? area < 0 : area > 0
    return wrongDirection ? [...ring].reverse() : ring
  })
}

function orientGeometry(geometry: Geometry | null): Geometry | null {
  switch (geometry?.type) {
    case "Polygon":
      return { ...geometry, coordinates: orientRings(geometry.coordinates) }
    case "MultiPolygon":
      return { ...geometry, coordinates: geometry.coordinates.map(orientRings) }
    case "GeometryCollection":
      return {
        ...geometry,
        geometries: geometry.geometries.map((part) => orientGeometry(part)!),
      }
    default:
      return geometry
  }
}

export function writeCollection(collection: Collection) {
  const features = collection.features.map((feature) => ({
    ...feature,
    geometry: orientGeometry(feature.geometry),
  }))
  return JSON.stringify({ ...collection, features }, null, 2) + "\n"
}
