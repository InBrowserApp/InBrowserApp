import {
  featuresOf,
  parseGeoJson,
  positionsOf,
} from "@workspace/geospatial/geojson"
import type { MapshaperFile } from "@workspace/geospatial/mapshaper"
import type { readShapefiles } from "@workspace/geospatial/shapefile"
import { zipSync } from "fflate"

export type Layer = ReturnType<typeof readShapefiles>[number]

export type Conversion =
  | { kind: "geojson"; layers: Layer[] }
  | {
      kind: "shapefile"
      layer: Layer
      zip: Uint8Array<ArrayBuffer>
      skipped: number
    }
  | { kind: "error"; error: "invalid" | "invalidCoordinates" }

const wgs84 =
  /^(?:CRS84|OGC:CRS84|EPSG:4326|urn:ogc:def:crs:OGC:1\.3:CRS84|urn:ogc:def:crs:EPSG::4326)$/i

export function readGeoJson(
  name: string,
  text: string
): Layer & { skipped: number } {
  const value = parseGeoJson(text)
  const { crs } = value as { crs?: { properties?: { name?: unknown } } | null }
  if (crs != null) {
    const declared = crs.properties?.name
    if (typeof declared !== "string" || !wgs84.test(declared)) {
      throw new Error("invalidCoordinates")
    }
  }

  const source = featuresOf(value)
  const features = source.filter(({ geometry }) => {
    if (!geometry) return false
    const positions = positionsOf(geometry)
    for (const [longitude, latitude] of positions) {
      if (Math.abs(longitude!) > 180 || Math.abs(latitude!) > 90) {
        throw new Error("invalidCoordinates")
      }
    }
    return positions.length > 0
  })
  if (!features.length) throw new Error("No GeoJSON coordinates")
  return {
    name,
    features,
    placement: "exact",
    skipped: source.length - features.length,
  }
}

export function asGeoJson(layer: Layer) {
  return JSON.stringify({ type: "FeatureCollection", features: layer.features })
}

export function asZip(files: Record<string, MapshaperFile>) {
  const encoder = new TextEncoder()
  return zipSync(
    Object.fromEntries(
      Object.entries(files).map(([name, data]) => [
        name,
        typeof data === "string" ? encoder.encode(data) : new Uint8Array(data),
      ])
    )
  )
}
