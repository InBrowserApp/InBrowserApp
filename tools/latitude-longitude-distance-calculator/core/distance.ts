import geographiclib from "geographiclib-geodesic"
import type { parsePair } from "@workspace/ui/lib/coordinate-pair"
const earth = geographiclib.Geodesic.WGS84
export function measure(
  from: ReturnType<typeof parsePair>,
  to: ReturnType<typeof parsePair>
) {
  if (!from || from === "invalid" || !to || to === "invalid") return null
  const { s12, azi1, azi2 } = earth.Inverse(from.lat, from.lon, to.lat, to.lon)
  if (!s12) return { meters: 0 }
  const mid = earth.Direct(from.lat, from.lon, azi1!, s12 / 2)
  // On the oblate WGS 84 ellipsoid opposite latitudes can admit two
  // shortest paths near the antimeridian. Opposite poles admit infinitely many.
  const multiple =
    from.lat === -to.lat && (Math.abs(from.lat) === 90 || azi1 !== azi2)
  return {
    meters: s12,
    bearing: (azi1! + 360) % 360,
    midpoint: { lat: mid.lat2!, lon: mid.lon2! },
    multiple,
  }
}
