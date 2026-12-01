import { topology } from "topojson-server"
import { positionsOf } from "@workspace/geospatial/geojson"
import type { Feature, FeatureCollection, Geometry, Position } from "geojson"
import type { GeometryObject, Topology } from "topojson-specification"

type GeoJsonFeature = Feature<Geometry | null>
type ArcReference = (positions: Position[]) => number[]

function normalizeEmpty(geometry: Geometry | null): Geometry | null {
  if (!geometry) return null
  if (geometry.type === "GeometryCollection") {
    return {
      ...geometry,
      geometries: geometry.geometries.flatMap((child) => {
        const normalized = normalizeEmpty(child)
        return normalized ? [normalized] : []
      }),
    }
  }
  return positionsOf(geometry).length ? geometry : null
}

function geometryObject(
  geometry: Geometry | null,
  arc: ArcReference
): GeometryObject {
  if (!geometry) return { type: null }
  switch (geometry.type) {
    case "Point":
    case "MultiPoint":
      return geometry
    case "LineString":
      return { type: geometry.type, arcs: arc(geometry.coordinates) }
    case "MultiLineString":
    case "Polygon":
      return { type: geometry.type, arcs: geometry.coordinates.map(arc) }
    case "MultiPolygon":
      return {
        type: geometry.type,
        arcs: geometry.coordinates.map((polygon) => polygon.map(arc)),
      }
    case "GeometryCollection":
      return {
        type: geometry.type,
        geometries: geometry.geometries.map((child) =>
          geometryObject(child, arc)
        ),
      }
  }
}

function fullPositionTopology(features: GeoJsonFeature[]): Topology {
  const arcs: Position[][] = []
  const references = new Map<string, number>()
  function arc(positions: Position[]) {
    const key = JSON.stringify(positions)
    const previous = references.get(key)
    if (previous !== undefined) return [previous]
    const index = arcs.push(positions) - 1
    references.set(key, index)
    references.set(JSON.stringify([...positions].reverse()), ~index)
    return [index]
  }
  return {
    type: "Topology",
    arcs,
    objects: {
      features: {
        type: "GeometryCollection",
        geometries: features.map(({ geometry, properties, id }) => ({
          ...geometryObject(geometry, arc),
          ...(id === undefined ? {} : { id }),
          ...(properties === null ? {} : { properties }),
        })),
      },
    },
  }
}

export function buildTopology(input: GeoJsonFeature[]) {
  const features = input.map((feature) => ({
    ...feature,
    geometry: normalizeEmpty(feature.geometry),
  }))
  // The upstream arc builder compares XY only. Full paths keep distinct Z and other ordinates.
  if (
    features.some(
      ({ geometry }) =>
        geometry &&
        positionsOf(geometry).some((position) => position.length > 2)
    )
  )
    return fullPositionTopology(features)
  const collection: FeatureCollection<Geometry | null> = {
    type: "FeatureCollection",
    features,
  }
  return topology({ features: collection })
}
