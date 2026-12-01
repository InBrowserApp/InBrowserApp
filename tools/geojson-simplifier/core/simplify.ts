import {
  featuresOf,
  parseGeoJson,
  parseWgs84GeoJson,
  positionsOf,
} from "@workspace/geospatial/geojson"
import type { Feature, FeatureCollection, Geometry } from "geojson"

type Document = ReturnType<typeof parseGeoJson>
type GeoFeature = Feature<Geometry | null>
type Detail = { features: GeoFeature[]; vertices: number; bytes: number }

export type Simplified = {
  original: Detail
  simplified: Detail
  file: string
  percentage: number
}

export type Response =
  | { kind: "result"; result: Simplified }
  | { kind: "error"; error: "invalid" | "invalidCoordinates" }

function isPath(geometry: Geometry) {
  return (
    (geometry.type === "LineString" ||
      geometry.type === "MultiLineString" ||
      geometry.type === "Polygon" ||
      geometry.type === "MultiPolygon") &&
    positionsOf(geometry).length > 0
  )
}

function transform(
  document: Document,
  map: (geometry: Geometry) => Geometry
): Document {
  function shape(geometry: Geometry): Geometry {
    if (geometry.type !== "GeometryCollection") return map(geometry)
    const geometries = geometry.geometries.map(shape)
    if (
      geometries.every((child, index) => child === geometry.geometries[index])
    )
      return geometry
    const output = { ...geometry, geometries }
    delete output.bbox
    return output
  }

  function feature(value: GeoFeature): GeoFeature {
    if (!value.geometry) return value
    const geometry = shape(value.geometry)
    if (geometry === value.geometry) return value
    const output = { ...value, geometry }
    delete output.bbox
    return output
  }

  if (document.type === "Feature") return feature(document)
  if (document.type !== "FeatureCollection") return shape(document)

  const features = document.features.map(feature)
  if (features.every((entry, index) => entry === document.features[index]))
    return document
  const result = { ...document, features }
  delete result.bbox
  return result
}

function restorePath(source: Geometry, result: Geometry): Geometry {
  if (source.type === "MultiLineString" && result.type === "LineString")
    return { ...source, coordinates: [result.coordinates] }
  if (source.type === "MultiPolygon" && result.type === "Polygon")
    return { ...source, coordinates: [result.coordinates] }
  return { ...source, ...result }
}

const encoder = new TextEncoder()

function describe(document: Document, text: string): Detail {
  const features = featuresOf(document)
  return {
    features,
    vertices: features.reduce(
      (count, { geometry }) =>
        count + (geometry ? positionsOf(geometry).length : 0),
      0
    ),
    bytes: encoder.encode(text).byteLength,
  }
}

export async function simplify(
  text: string,
  percentage: number,
  process: (input: string, percentage: number) => Promise<string>
): Promise<Simplified> {
  const original = parseWgs84GeoJson(text)
  const input: FeatureCollection = { type: "FeatureCollection", features: [] }
  transform(original, (geometry) => {
    if (isPath(geometry))
      input.features.push({
        type: "Feature",
        id: input.features.length,
        properties: null,
        geometry,
      })
    return geometry
  })

  let simplified = original
  if (percentage < 100 && input.features.length) {
    const output = parseGeoJson(
      await process(JSON.stringify(input), percentage)
    )
    const geometries = new Map<number, Geometry>()
    for (const { id, geometry } of featuresOf(output)) {
      if (typeof id === "number" && geometry && isPath(geometry))
        geometries.set(id, geometry)
    }
    let index = 0
    simplified = transform(original, (geometry) => {
      if (!isPath(geometry)) return geometry
      const result = geometries.get(index++)
      if (!result) return geometry
      const output = restorePath(geometry, result)
      delete output.bbox
      return output
    })
  }

  const file = JSON.stringify(simplified)
  return {
    original: describe(original, text),
    simplified: describe(simplified, file),
    file,
    percentage,
  }
}
