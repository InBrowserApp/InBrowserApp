import {
  featuresOf,
  parseWgs84GeoJson,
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

export function readGeoJson(
  name: string,
  text: string
): Layer & { skipped: number } {
  const value = parseWgs84GeoJson(text)
  const source = featuresOf(value)
  const features = source.filter(
    ({ geometry }) => geometry && positionsOf(geometry).length > 0
  )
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
