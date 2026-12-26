import { parsePair } from "@workspace/ui/lib/coordinate-pair"

const alphabet = "0123456789bcdefghjkmnpqrstuvwxyz"
const decimal = new Intl.NumberFormat("en", {
  useGrouping: false,
  maximumSignificantDigits: 17,
})
function pair(lat: number, lon: number) {
  return decimal.format(lat) + ", " + decimal.format(lon)
}

// A requested length encodes a point. Otherwise the input is the code itself.
export function convert(raw: string, length?: number) {
  const text = raw.trim()
  if (!text) return null
  const point = length === undefined ? null : parsePair(text)
  if (point === "invalid") return "invalidPoint"
  const hash = text.toLowerCase()
  if (
    !point &&
    (hash.length > 12 || !/^[0-9bcdefghjkmnpqrstuvwxyz]+$/i.test(text))
  )
    return "invalidCode"
  const lon = { min: -180, max: 180 },
    lat = { min: -90, max: 90 }
  let axis = lon
  let code = ""
  for (let i = 0; i < (length ?? hash.length); i++) {
    let value = 0
    const digit = point ? 0 : alphabet.indexOf(hash[i]!)
    for (let mask = 16; mask > 0; mask >>= 1) {
      const mid = (axis.min + axis.max) / 2
      const upper = point
        ? (axis === lon ? point.lon : point.lat) >= mid
        : (digit & mask) !== 0
      if (upper) {
        axis.min = mid
        value |= mask
      } else axis.max = mid
      axis = axis === lon ? lat : lon
    }
    code += alphabet[value]
  }
  const centerLat = (lat.min + lat.max) / 2
  const metersPerDegree = (6371008.8 * Math.PI) / 180
  return {
    code,
    center: pair(centerLat, (lon.min + lon.max) / 2),
    southwest: pair(lat.min, lon.min),
    northeast: pair(lat.max, lon.max),
    width:
      (lon.max - lon.min) *
      metersPerDegree *
      Math.cos((centerLat * Math.PI) / 180),
    height: (lat.max - lat.min) * metersPerDegree,
  }
}
export function distance(meters: number, lang: string) {
  const km = meters >= 1000
  return (
    (km ? meters / 1000 : meters).toLocaleString(lang, {
      maximumSignificantDigits: 4,
    }) + (km ? " km" : " m")
  )
}
