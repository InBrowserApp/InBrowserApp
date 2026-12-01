import { escapeXml, xmlChildren as gpxChildren } from "./xml"
import type { Feature } from "geojson"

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
  /^\d{4}-\d{2}-\d{2}T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?|24:00:00(?:\.0+)?)(?:Z|[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00))?$/

export function gpxTimestamp(text?: string | null) {
  const time = text?.trim()
  if (!time || !timePattern.test(time) || time.startsWith("0000"))
    return undefined
  const date = new Date(time.slice(0, 10))
  return date.getUTCDate() === Number(time.slice(8, 10)) ? time : undefined
}

export type GpxTrackPoint = GpxPoint & { readonly time?: string }
export type GpxTrack = Readonly<{
  name?: string
  segments: readonly (readonly GpxTrackPoint[])[]
}>

export function gpxTrackFeatures(segments: GpxTrack["segments"]): Feature[] {
  return segments.map((segment) => ({
    type: "Feature",
    properties: {},
    geometry:
      segment.length === 1
        ? { type: "Point", coordinates: [segment[0]!.lon, segment[0]!.lat] }
        : {
            type: "LineString",
            coordinates: segment.map(({ lon, lat }) => [lon, lat]),
          },
  }))
}

const decimal = new Intl.NumberFormat("en-US", {
  useGrouping: false,
  maximumFractionDigits: 20,
})

export function writeGpxTracks(tracks: readonly GpxTrack[]) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<gpx version="1.1" creator="InBrowser.App" xmlns="http://www.topografix.com/GPX/1/1">',
  ]
  for (const { name, segments } of tracks) {
    if (!segments.length) continue
    lines.push("<trk>")
    if (name) lines.push(`<name>${escapeXml(name)}</name>`)
    for (const segment of segments) {
      lines.push("<trkseg>")
      for (const { lat, lon, elevation, time } of segment) {
        const altitude =
          elevation === undefined
            ? ""
            : `<ele>${decimal.format(elevation)}</ele>`
        const timestamp = time ? `<time>${escapeXml(time)}</time>` : ""
        lines.push(
          `<trkpt lat="${decimal.format(lat)}" lon="${decimal.format(lon === 180 ? -180 : lon)}">${altitude}${timestamp}</trkpt>`
        )
      }
      lines.push("</trkseg>")
    }
    lines.push("</trk>")
  }
  lines.push("</gpx>", "")
  return lines.join("\n")
}

export async function readGpxFile(file: Blob) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const utf8 = new TextDecoder("utf-8", { fatal: true })
  const little =
    (bytes[0] === 0xff && bytes[1] === 0xfe) ||
    (bytes[0] === 0x3c && bytes[1] === 0)
  const big =
    (bytes[0] === 0xfe && bytes[1] === 0xff) ||
    (bytes[0] === 0 && bytes[1] === 0x3c)
  if (little || big) {
    return new TextDecoder(little ? "utf-16le" : "utf-16be", {
      fatal: true,
    }).decode(bytes)
  }
  if (String.fromCharCode(...bytes.subarray(0, 5)) === "<?xml") {
    const end = bytes.findIndex(
      (byte, index) => byte === 63 && bytes[index + 1] === 62
    )
    if (end !== -1) {
      const declaration = utf8.decode(bytes.subarray(0, end))
      const encoding = /^<\?xml\s[^?]*?\bencoding\s*=\s*(["'])([^"']+)\1/.exec(
        declaration
      )?.[2]
      if (encoding)
        return new TextDecoder(encoding, { fatal: true }).decode(bytes)
    }
  }
  return utf8.decode(bytes)
}
