import geographiclib from "geographiclib-geodesic"
import { parsePair, formatPair } from "@workspace/ui/lib/coordinate-pair"

export const meters = { m: 1, km: 1000, mi: 1609.344, ft: 0.3048, nmi: 1852 }
export type Unit = keyof typeof meters
export type Values = {
  from: string
  bearing: string
  distance: string
  unit: Unit
}

function decimal(raw: string, max: number) {
  const s = raw.trim().replace(",", ".")
  if (!s) return null
  return /^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) && Number(s) <= max
    ? Number(s)
    : "invalid"
}

export function calculate(input: Values) {
  const from = parsePair(input.from)
  const bearing = decimal(input.bearing, 360)
  const scale = meters[input.unit]
  const distance = decimal(input.distance, 40076000 / scale)
  const errors = {
    from: from === "invalid",
    bearing: bearing === "invalid",
    distance: distance === "invalid",
  }
  if (
    !from ||
    from === "invalid" ||
    typeof bearing !== "number" ||
    typeof distance !== "number"
  )
    return { errors }

  const { lat2, lon2, azi2 } = geographiclib.Geodesic.WGS84.Direct(
    from.lat,
    from.lon,
    bearing,
    distance * scale
  )
  const point = distance === 0 ? from : { lat: lat2!, lon: lon2! }
  return {
    errors,
    result: {
      pair: formatPair(point),
      bearing: bearing % 360,
      arrival:
        distance === 0 ? null : Number(((azi2! + 360) % 360).toFixed(3)) % 360,
    },
  }
}
