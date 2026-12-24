import geographiclib from "geographiclib-geodesic"
import { normalizeDigits } from "@workspace/ui/lib/file-size-input"

// Keep spaces while typing and prevent RTL digits from reordering the pair.
export function normalizePair(raw: string) {
  return raw
    .replace(/\S+/gu, normalizeDigits)
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[−﹣]/g, "-")
    .replaceAll("٫", ".")
    .replaceAll("،", ",")
    .replaceAll("؛", ";")
    .replace(/[०-९๐-๙]/g, (d) =>
      String(d.charCodeAt(0) - (d < "๐" ? 0x966 : 0xe50))
    )
}

export function parsePair(raw: string) {
  const s = raw.trim()
  if (!s) return null
  const parts = s.includes(";")
    ? s.split(";", 3).map((v) => v.replace(",", "."))
    : s.split(",", 3)
  if (
    parts.length !== 2 ||
    !parts.every((v) => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v.trim()))
  )
    return "invalid"
  const lat = Number(parts[0]),
    lon = Number(parts[1])
  return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon } : "invalid"
}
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
