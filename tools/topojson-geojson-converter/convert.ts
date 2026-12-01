import { feature } from "topojson-client"
import {
  featuresOf,
  geoJsonValue,
  orientPolygonGeometry,
  positionsOf,
} from "@workspace/geospatial/geojson"
import type { Feature, FeatureCollection, Geometry } from "geojson"
import type {
  GeometryObject,
  Properties,
  Topology,
} from "topojson-specification"

import { buildTopology } from "./build-topology"
import {
  geometryValidator,
  isRecord,
  validateTransform,
} from "./validate-topology"

type GeoJsonFeature = Feature<Geometry | null>
type Source = ReturnType<typeof geoJsonValue>
const previewLimit = 300

export type Conversion = {
  format: "geojson" | "topojson"
  name: string
  count: number
  preview: Feature<Geometry>[]
  output: Blob
}

export class EmptyTopology extends Error {}

function assertTopology(value: Record<string, unknown>): Topology {
  if (!isRecord(value.objects) || !Array.isArray(value.arcs))
    throw new Error("Invalid TopoJSON topology")
  const objects = Object.values(value.objects)
  if (!objects.length) throw new EmptyTopology()
  validateTransform(value.transform)
  return value as unknown as Topology
}

export function readSource(
  text: string
): { kind: "topology"; value: Topology } | { kind: "geojson"; value: Source } {
  const parsed: unknown = JSON.parse(text)
  if (isRecord(parsed) && parsed.type === "Topology")
    return { kind: "topology", value: assertTopology(parsed) }
  return { kind: "geojson", value: geoJsonValue(parsed) }
}

function preview(features: GeoJsonFeature[]) {
  const result: Feature<Geometry>[] = []
  for (const { geometry } of features) {
    if (result.length === previewLimit) break
    if (!geometry) continue
    const points = positionsOf(geometry)
    if (
      points.length &&
      points.every(
        ([longitude, latitude]) =>
          Math.abs(longitude!) <= 180 && Math.abs(latitude!) <= 90
      )
    )
      result.push({ type: "Feature", geometry, properties: null })
  }
  return result
}

function conversion(
  format: Conversion["format"],
  name: string,
  value: Topology | FeatureCollection<Geometry | null>,
  features: GeoJsonFeature[]
): Conversion {
  return {
    format,
    name,
    count: features.length,
    output: new Blob([JSON.stringify(value), "\n"], {
      type: format === "geojson" ? "application/geo+json" : "application/json",
    }),
    preview: preview(features),
  }
}

function hasMetadata(object: GeometryObject<Properties>) {
  return object.id != null || object.properties != null
}

export function toGeoJson(
  input: Topology,
  stem: string,
  index?: number
): Conversion {
  const entries = Object.entries(input.objects)
  const selected = index === undefined ? entries : [entries[index]!]
  const validate = geometryValidator(input)
  const features = selected.flatMap(([, object]) => {
    validate(object)
    // An annotated collection of bare geometries is one compound feature.
    const standalone =
      object.type === "GeometryCollection" &&
      hasMetadata(object) &&
      !object.geometries.some(hasMetadata)
    const decoded = geoJsonValue(
      feature(
        input,
        standalone
          ? { type: "GeometryCollection", geometries: [object] }
          : object
      )
    )
    return featuresOf(decoded).map((item) => ({
      ...item,
      geometry: orientPolygonGeometry(item.geometry),
    }))
  })
  const name = index === undefined ? stem : selected[0]![0]
  return conversion(
    "geojson",
    name,
    { type: "FeatureCollection", features },
    features
  )
}

export function toTopoJson(input: Source, name: string): Conversion {
  const features = featuresOf(input)
  const value = buildTopology(features)
  return conversion("topojson", name, value, features)
}
