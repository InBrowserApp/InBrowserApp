import type { Feature, Geometry } from "geojson"

export const previewLimit = 300

export type ConversionError =
  | "invalid"
  | "empty"
  | "projection"
  | "geometry"
  | "invalidCoordinates"

export type Conversion = {
  format: "geojson" | "gpkg"
  name: string
  output: Blob
  count: number
  preview: Feature<Geometry>[]
}

export class GeoPackageConversionError extends Error {
  constructor(readonly kind: ConversionError) {
    super(kind)
  }
}
