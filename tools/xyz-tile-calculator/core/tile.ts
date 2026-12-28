import { parsePair } from "@workspace/ui/lib/coordinate-pair"
export const maxZoom = 24
export const sample = {
  point: "35.6590699, 139.7006793",
  tile: "18/232798/103246",
}
const latitude = (fraction: number) =>
  (Math.atan(Math.sinh(Math.PI * (1 - 2 * fraction))) * 180) / Math.PI
const longitude = (fraction: number) => fraction * 360 - 180
const edge = latitude(0)
const format = new Intl.NumberFormat("en", {
  useGrouping: false,
  maximumFractionDigits: 10,
}).format
function describe(x: number, y: number, z: number, clipped = false) {
  const n = 2 ** z
  let quadkey = ""
  for (let bit = z - 1; bit >= 0; bit--)
    quadkey += ((x >> bit) & 1) + 2 * ((y >> bit) & 1)
  return {
    xyz: [z, x, y].join("/"),
    tms: [z, x, n - 1 - y].join("/"),
    quadkey,
    clipped,
    center: [latitude((y + 0.5) / n), longitude((x + 0.5) / n)]
      .map(format)
      .join(", "),
    bounds: [
      longitude(x / n),
      latitude((y + 1) / n),
      longitude((x + 1) / n),
      latitude(y / n),
    ]
      .map(format)
      .join(", "),
  }
}
export function calculate(raw: string, zoom?: number) {
  const text = raw.trim()
  if (!text) return null
  if (zoom === undefined) {
    const match = text.match(
      /^\/?(\d{1,2})\/(\d{1,8})\/(\d{1,8})(?:\.(?:png|jpe?g|webp|pbf|mvt|avif))?$/i
    )
    if (!match) return "invalidTile"
    const z = Number(match[1]),
      x = Number(match[2]),
      y = Number(match[3])
    if (z > maxZoom || x >= 2 ** z || y >= 2 ** z) return "invalidTile"
    return describe(x, y, z)
  }
  const point = parsePair(text)
  if (!point || point === "invalid") return "invalidPoint"
  const n = 2 ** zoom
  const lat = Math.max(-edge, Math.min(edge, point.lat))
  const x = ((point.lon + 180) / 360) * n
  const y =
    ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n
  // Compare against the nearest grid line in degrees. A projection alone can
  // round a point just north or west of an edge onto the edge itself.
  const column = Math.round(x),
    row = Math.round(y)
  const tileX = point.lon < longitude(column / n) ? column - 1 : column
  const tileY = lat > latitude(row / n) ? row - 1 : row
  return describe(
    Math.min(n - 1, tileX),
    Math.min(n - 1, tileY),
    zoom,
    lat !== point.lat
  )
}
