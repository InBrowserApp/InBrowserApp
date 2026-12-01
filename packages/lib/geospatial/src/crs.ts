import proj4 from "proj4"
import { findSystem, mercatorXYLimit } from "./coordinate-systems"

export const wgs84 = "EPSG:4326"
export const webMercator = "EPSG:3857"
const mercatorAlias =
  /^(?:GOOGLE|(?:EPSG|ESRI):(?:3785|900913|102100|102113))$/i
const authority =
  /^(?:EPSG:\s*|urn:ogc:def:crs:EPSG:[^:]*:|https?:\/\/www\.opengis\.net\/def\/crs\/EPSG\/[^/]+\/)?(\d+)$/i
const longitudeLatitude =
  /^(?:WGS84|WGS 84|CRS84|OGC:CRS84|urn:ogc:def:crs:OGC:[^:]*:CRS84|https?:\/\/www\.opengis\.net\/def\/crs\/OGC\/[^/]+\/CRS84)$/i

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
  const geographic = definition.names.includes("longlat")
  const { units } = definition as typeof definition & { units?: string }
  if (geographic && units && !/^degrees?$/i.test(units))
    throw new Error("Geographic CRS must use degrees")
  return {
    name,
    definition,
    definitionText: system?.definition ?? name,
    geographic,
  }
}

export type Crs = ReturnType<typeof resolveCrs>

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

export function coordinateTransform(source: Crs, target: Crs) {
  const { forward } = proj4(source.definition, target.definition)
  return (x: number, y: number) => {
    const input = coordinatesIn(source, x, y)
    const [outX, outY] = source.name === target.name ? input : forward(input)
    return coordinatesIn(target, outX, outY)
  }
}
