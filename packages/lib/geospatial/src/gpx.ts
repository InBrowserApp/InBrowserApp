import { xmlChildren as gpxChildren } from "./xml"

export type GpxPoint = Readonly<{
  lon: number
  lat: number
  elevation?: number
}>

export { gpxChildren }

function numeric(text: string | null | undefined) {
  return text?.trim() ? Number(text) : Number.NaN
}

export function readGpxPosition(element: Element): GpxPoint {
  const lat = numeric(element.getAttribute("lat"))
  const lon = numeric(element.getAttribute("lon"))
  if (
    !Number.isFinite(lat) ||
    Math.abs(lat) > 90 ||
    !Number.isFinite(lon) ||
    Math.abs(lon) > 180
  ) {
    throw new Error("Invalid GPX coordinates")
  }
  const elevation = numeric(gpxChildren(element, "ele")[0]?.textContent)
  return Number.isFinite(elevation) ? { lat, lon, elevation } : { lat, lon }
}

export function gpxDistanceBetween(first: GpxPoint, second: GpxPoint) {
  const radians = Math.PI / 180
  const sinLat = Math.sin(((second.lat - first.lat) * radians) / 2)
  const sinLon = Math.sin(((second.lon - first.lon) * radians) / 2)
  const h =
    sinLat ** 2 +
    sinLon ** 2 * Math.cos(first.lat * radians) * Math.cos(second.lat * radians)
  return 2 * 6371008.8 * Math.asin(Math.sqrt(Math.min(1, h)))
}

const timePattern =
  /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))?$/

export function gpxTimestamp(text?: string | null) {
  const time = text?.trim()
  if (!time || !timePattern.test(time) || time.startsWith("0000"))
    return undefined
  const date = new Date(time.slice(0, 10))
  return date.getUTCDate() === Number(time.slice(8, 10)) ? time : undefined
}
