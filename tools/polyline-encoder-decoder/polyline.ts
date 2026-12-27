import {
  formatPair,
  normalizePair,
  parsePair,
} from "@workspace/ui/lib/coordinate-pair"
import Decimal from "decimal.js"
import type { Feature } from "geojson"

export type Mode = "encode" | "decode"
type Position = [longitude: number, latitude: number]

function delta(value: number) {
  let bits = value < 0 ? -2 * value - 1 : 2 * value
  let text = ""
  while (bits >= 32) {
    text += String.fromCharCode((bits & 31) + 95)
    bits >>>= 5
  }
  return text + String.fromCharCode(bits + 63)
}

export function convert(raw: string, mode: Mode, precision: number) {
  if (raw.length > 500_000) return { error: "limit" } as const
  const code = raw.trim()
  if (!code) return
  const scale = 10 ** precision
  const points: Position[] = []
  let lat = 0,
    lon = 0,
    output = ""
  if (mode === "encode") {
    const rows = normalizePair(raw).split(/\r\n?|\n/)
    const round = (n: number) => new Decimal(n).times(scale).round().toNumber()
    for (const [i, row] of rows.entries()) {
      const pair = parsePair(row)
      if (!pair) continue
      if (pair === "invalid") return { error: "line", line: i + 1 } as const
      if (points.length === 10000) return { error: "limit" } as const
      const y = round(pair.lat),
        x = round(pair.lon)
      output += delta(y - lat) + delta(x - lon)
      lat = y
      lon = x
      points.push([lon / scale, lat / scale])
    }
    if (!points.length) return
  } else {
    let index = 0
    function read() {
      let bits = 0
      // Even a 360° jump at precision 6 fits in six 5-bit groups.
      for (let shift = 0; shift < 30 && index < code.length; shift += 5) {
        const chunk = code.charCodeAt(index++) - 63
        if (chunk < 0 || chunk > 63 || (shift > 0 && chunk === 0)) return NaN
        bits |= (chunk & 31) << shift
        if (chunk < 32) return bits & 1 ? ~(bits >>> 1) : bits >>> 1
      }
      return NaN
    }
    while (index < code.length) {
      if (points.length === 10000) return { error: "limit" } as const
      lat += read()
      lon += read()
      if (!(Math.abs(lat) <= 90 * scale && Math.abs(lon) <= 180 * scale))
        return { error: "invalid" } as const
      points.push([lon / scale, lat / scale])
    }
    output = points.map(([lon, lat]) => formatPair({ lat, lon })).join("\n")
  }
  return { output, points }
}

// Keep adjacent longitudes together across the date line, for display only.
export function route(points: Position[]): Feature[] {
  let previous = points[0]![0]
  let offset = 0
  const coordinates = points.map(([lon, lat]): Position => {
    const jump = lon - previous
    if (jump > 180) offset -= 360
    if (jump < -180) offset += 360
    previous = lon
    return [lon + offset, lat]
  })
  const first = coordinates[0]!
  const features: Feature[] = [
    {
      type: "Feature",
      properties: {},
      geometry: {
        type: "MultiPoint",
        coordinates:
          coordinates.length === 1 ? [first] : [first, coordinates.at(-1)!],
      },
    },
  ]
  if (coordinates.length > 1)
    features.push({
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates },
    })
  return features
}
