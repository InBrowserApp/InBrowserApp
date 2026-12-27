import { parsePair } from "@workspace/ui/lib/coordinate-pair"
import { classify, decode, encode, recover } from "./olc"

const decimal = new Intl.NumberFormat("en", {
  useGrouping: false,
  maximumFractionDigits: 17,
})
function pair(lat: number, lon: number) {
  return decimal.format(lat) + ", " + decimal.format(lon)
}

export function convert(
  raw: string,
  length: number | undefined,
  reference: string
) {
  const text = raw.trim()
  if (!text) return null
  let code = text.toUpperCase()
  let short = false
  if (length !== undefined) {
    const point = parsePair(text)
    if (!point || point === "invalid") return "invalidPoint"
    code = encode(point.lat, point.lon, length)
  } else {
    const kind = classify(code)
    if (!kind) return "invalidCode"
    if (kind === "short") {
      short = true
      const point = parsePair(reference)
      if (!point) return "needReference"
      if (point === "invalid") return "invalidReference"
      code = recover(code, point.lat, point.lon)
    }
  }
  const box = decode(code)
  return {
    code,
    short,
    center: pair(box.lat, box.lon),
    southwest: pair(box.south, box.west),
    northeast: pair(box.north, box.east),
  }
}
