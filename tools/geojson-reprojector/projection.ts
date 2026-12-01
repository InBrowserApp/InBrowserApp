import proj4 from "proj4"
import {
  findSystem,
  mercatorXYLimit,
} from "@workspace/geospatial/coordinate-systems"
import {
  orientPolygonGeometry,
  parseGeoJson,
} from "@workspace/geospatial/geojson"
import type { Feature, Geometry, Position } from "geojson"

const wgs84 = "EPSG:4326"
const webMercator = "EPSG:3857"
const mercatorAlias =
  /^(?:GOOGLE|(?:EPSG|ESRI):(?:3785|900913|102100|102113))$/i
const authority =
  /^(?:EPSG:\s*|urn:ogc:def:crs:EPSG:[^:]*:|https?:\/\/www\.opengis\.net\/def\/crs\/EPSG\/[^/]+\/)?(\d+)$/i
const longitudeLatitude =
  /^(?:WGS84|WGS 84|CRS84|OGC:CRS84|urn:ogc:def:crs:OGC:[^:]*:CRS84|https?:\/\/www\.opengis\.net\/def\/crs\/OGC\/[^/]+\/CRS84)$/i

type FileError = "invalidFile" | "sourceError" | "conversionError"

export type ProjectedFile =
  | { input: string; name: string; text: string }
  | { input: string; error: FileError }

export function resolveCrs(value: string) {
  const text = value.trim()
  const match = authority.exec(text)
  const identifier = match ? `EPSG:${Number(match[1])}` : text
  const system = findSystem(identifier)
  const name = system
    ? `EPSG:${system.code}`
    : mercatorAlias.test(identifier)
      ? webMercator
      : longitudeLatitude.test(identifier)
        ? wgs84
        : identifier
  const definition = new proj4.Proj(system?.definition ?? name)
  if (definition.names.includes("geocent"))
    throw new Error("A horizontal CRS is required")
  return { name, definition, geographic: definition.names.includes("longlat") }
}

type Crs = ReturnType<typeof resolveCrs>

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

function bound(value: number, limit: number, tolerance: number) {
  if (Math.abs(value) > limit + tolerance)
    throw new Error("Coordinates outside CRS")
  return Math.max(-limit, Math.min(limit, value))
}

function coordinatesIn(crs: Crs, x: number, y: number): [number, number] {
  if (!Number.isFinite(x) || !Number.isFinite(y))
    throw new Error("Invalid coordinates")
  if (crs.geographic) return [bound(x, 180, 1e-9), bound(y, 90, 1e-9)]
  if (crs.name === webMercator) {
    return [
      bound(x, mercatorXYLimit, 0.0005),
      bound(y, mercatorXYLimit, 0.0005),
    ]
  }
  return [x, y]
}

function makeTransform(source: Crs, target: Crs) {
  const { forward } = proj4(source.definition, target.definition)
  return ([x, y, ...extra]: Position): Position => {
    const input = coordinatesIn(source, x!, y!)
    const [longitude, latitude] =
      source.name === target.name ? input : forward(input)
    return [...coordinatesIn(target, longitude, latitude), ...extra]
  }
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
