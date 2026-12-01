import {
  coordinateTransform,
  resolveCrs,
  wgs84,
  type Crs,
} from "@workspace/geospatial/crs"
import {
  orientPolygonGeometry,
  parseGeoJson,
} from "@workspace/geospatial/geojson"
import type { Feature, Geometry, Position } from "geojson"

type FileError = "invalidFile" | "sourceError" | "conversionError"

export type ProjectedFile =
  | { input: string; name: string; text: string }
  | { input: string; error: FileError }

function sourceCrs(value: ReturnType<typeof parseGeoJson>, override: string) {
  if (override.trim()) return resolveCrs(override)
  const { crs } = value as {
    crs?: {
      type?: string
      properties?: { name?: unknown; code?: unknown }
    } | null
  }
  if (crs == null) return resolveCrs(wgs84)
  const name = crs.properties?.name
  if (typeof name === "string") return resolveCrs(name)
  const code = crs.properties?.code
  if (
    crs.type?.toUpperCase() === "EPSG" &&
    (typeof code === "number" || typeof code === "string")
  ) {
    return resolveCrs(`EPSG:${code}`)
  }
  throw new Error("Invalid source CRS")
}

function makeTransform(source: Crs, target: Crs) {
  const transform = coordinateTransform(source, target)
  return ([x, y, ...extra]: Position): Position => [
    ...transform(x!, y!),
    ...extra,
  ]
}

type Transform = ReturnType<typeof makeTransform>

function projectGeometry(geometry: Geometry, convert: Transform): Geometry {
  const clean = { ...geometry, bbox: undefined }
  switch (clean.type) {
    case "Point":
      return {
        ...clean,
        coordinates: clean.coordinates.length ? convert(clean.coordinates) : [],
      }
    case "MultiPoint":
    case "LineString":
      return { ...clean, coordinates: clean.coordinates.map(convert) }
    case "MultiLineString":
    case "Polygon":
      return {
        ...clean,
        coordinates: clean.coordinates.map((line) => line.map(convert)),
      }
    case "MultiPolygon":
      return {
        ...clean,
        coordinates: clean.coordinates.map((polygon) =>
          polygon.map((ring) => ring.map(convert))
        ),
      }
    case "GeometryCollection":
      return {
        ...clean,
        geometries: clean.geometries.map((part) =>
          projectGeometry(part, convert)
        ),
      }
  }
}

function projectFeature(
  feature: Feature<Geometry | null>,
  convert: (geometry: Geometry) => Geometry
) {
  return {
    ...feature,
    bbox: undefined,
    geometry: feature.geometry ? convert(feature.geometry) : null,
  }
}

export function projectFile(
  input: string,
  text: string,
  override: string,
  target: Crs
): ProjectedFile {
  let value: ReturnType<typeof parseGeoJson>
  try {
    value = parseGeoJson(text)
  } catch {
    return { input, error: "invalidFile" }
  }

  let source: Crs
  try {
    source = sourceCrs(value, override)
  } catch {
    return { input, error: "sourceError" }
  }

  try {
    const transform = makeTransform(source, target)
    const convert = (geometry: Geometry) => {
      const next = projectGeometry(geometry, transform)
      return target.name === wgs84 ? orientPolygonGeometry(next)! : next
    }
    const projected =
      value.type === "FeatureCollection"
        ? {
            ...value,
            bbox: undefined,
            features: value.features.map((feature) =>
              projectFeature(feature, convert)
            ),
          }
        : value.type === "Feature"
          ? projectFeature(value, convert)
          : convert(value)
    const crs =
      target.name === wgs84
        ? undefined
        : { type: "name", properties: { name: target.name } }
    const stem =
      input.replace(/\.(?:geojson|json)$/i, "").replace(/[\\/]/g, "_") || "data"
    const suffix = target.name.startsWith("EPSG:")
      ? target.name.toLowerCase().replace(":", "-")
      : "reprojected"
    return {
      input,
      name: `${stem}-${suffix}.geojson`,
      text: JSON.stringify({ ...projected, crs }) + "\n",
    }
  } catch {
    return { input, error: "conversionError" }
  }
}
