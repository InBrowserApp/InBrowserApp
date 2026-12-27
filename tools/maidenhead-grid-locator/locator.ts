import geographiclib from "geographiclib-geodesic"
import { parsePair, formatPair } from "@workspace/ui/lib/coordinate-pair"

const digits = "0123456789"
const steps = [
  [2400, "ABCDEFGHIJKLMNOPQR"],
  [240, digits],
  [10, "abcdefghijklmnopqrstuvwx"],
  [1, digits],
] as const

// Index in the finest grid. Compare the nearest boundary in degrees to
// avoid rounding a point just below an edge into the following cell.
function index(value: number, scale: number) {
  const near = Math.round(value * scale)
  const cell = value < near / scale ? near - 1 : near
  return Math.min(43199, cell + 21600)
}

export function decode(input: string) {
  const code = input.trim()
  if (!/^[a-r]{2}(?:[0-9]{2}(?:[a-x]{2}(?:[0-9]{2})?)?)?$/i.test(code))
    return null
  let west = -21600,
    south = -21600,
    size = 0,
    locator = ""
  for (let i = 0; i < code.length; i += 2) {
    const [unit, alphabet] = steps[i / 2]!
    const pair = code.slice(i, i + 2)
    const normalized = i === 4 ? pair.toLowerCase() : pair.toUpperCase()
    locator += normalized
    west += unit * alphabet.indexOf(normalized[0]!)
    south += unit * alphabet.indexOf(normalized[1]!)
    size = unit
  }
  const at = (offset: number) => ({
    lat: (south + offset) / 240,
    lon: (west + offset) / 120,
  })
  const point = at(size / 2)
  return {
    locator,
    point,
    center: formatPair(point),
    sw: formatPair(at(0)),
    ne: formatPair(at(size)),
  }
}

export function looksLikeLocator(raw: string) {
  return /^[a-z]/i.test(raw.trimStart())
}

export function convert(raw: string, length: number) {
  const text = raw.trim()
  if (!text) return null
  if (looksLikeLocator(text)) return decode(text) ?? "invalidCode"
  const pair = parsePair(text)
  if (!pair || pair === "invalid") return "invalidPoint"
  const lon = index(pair.lon, 120),
    lat = index(pair.lat, 240)
  let code = ""
  for (const [unit, alphabet] of steps) {
    code +=
      alphabet[Math.floor(lon / unit) % alphabet.length]! +
      alphabet[Math.floor(lat / unit) % alphabet.length]!
    if (code.length === length) break
  }
  return decode(code)
}

type Grid = NonNullable<ReturnType<typeof decode>>
export function path(a: Grid, b: Grid) {
  const from = a.point,
    to = b.point
  const { s12, azi1, azi2 } = geographiclib.Geodesic.WGS84.Inverse(
    from.lat,
    from.lon,
    to.lat,
    to.lon
  )
  if (!s12) return { km: 0 }
  return {
    km: s12 / 1000,
    bearing: (azi1! + 360) % 360,
    multiple: from.lat === -to.lat && azi1 !== azi2,
  }
}
