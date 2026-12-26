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

function decimal(
  raw: string,
  max: number,
  group: string | undefined,
  invalid: "badAngle" | "badDistance"
) {
  const s = raw.trim()
  if (!s) return null
  // Accept decimal dots and commas but never reinterpret a local thousands group.
  if (group && s.includes(group) && /^\+?[1-9]\d{0,2}[.,]\d{3}$/.test(s))
    return "grouped"
  const value = Number(s.replace(",", "."))
  return /^\+?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(s) && value <= max
    ? value
    : invalid
}

export function calculate(input: Values, lang: string) {
  const group = new Intl.NumberFormat(lang)
    .formatToParts(10000)
    .find((part) => part.type === "group")?.value
  const from = parsePair(input.from)
  const bearing = decimal(input.bearing, 360, group, "badAngle")
  const scale = meters[input.unit]
  const distance = decimal(
    input.distance,
    40076000 / scale,
    group,
    "badDistance"
  )
  const errors = {
    from: from === "invalid" ? "invalid" : null,
    bearing: typeof bearing === "string" ? bearing : null,
    distance: typeof distance === "string" ? distance : null,
  } as const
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
