// Open Location Code grid, measured in integer units of the finest cell.
// https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md
const alphabet = "23456789CFGHJMPQRVWX"
const latScale = 25000000
const lonScale = 8192000
export const lengths = [2, 4, 6, 8, 10, 11, 12, 13, 14, 15]

// Compare in degrees because multiplication can round a point up to the next boundary.
function gridIndex(value: number, scale: number) {
  const scaled = value * scale
  const nearest = Math.round(scaled)
  return nearest / scale > value ? nearest - 1 : nearest
}

export function encode(lat: number, lon: number, length: number) {
  const y = Math.min(
    180 * latScale - 1,
    Math.max(0, gridIndex(lat, latScale) + 90 * latScale)
  )
  const x = (gridIndex(lon, lonScale) + 180 * lonScale) % (360 * lonScale)
  const east = x < 0 ? x + 360 * lonScale : x
  let digits = ""
  for (let step = 20; digits.length < Math.min(length, 10); step /= 20) {
    digits += alphabet[Math.floor(y / Math.round(step * latScale)) % 20]!
    digits += alphabet[Math.floor(east / Math.round(step * lonScale)) % 20]!
  }
  for (let i = 1; i <= Math.min(length, 15) - 10; i++) {
    const row = Math.floor(y / 5 ** (5 - i)) % 5
    const col = Math.floor(east / 4 ** (5 - i)) % 4
    digits += alphabet[4 * row + col]
  }
  return digits.slice(0, 8).padEnd(8, "0") + "+" + digits.slice(8)
}

export function classify(code: string) {
  const split = code.indexOf("+")
  if (
    split < 0 ||
    split > 8 ||
    split % 2 ||
    code.length === 1 ||
    code.length === split + 2
  )
    return null
  const digits = code.replace("+", "")
  const unpadded = digits.length === 8 ? digits.replace(/0+$/, "") : digits
  if (!/^[23456789CFGHJMPQRVWX]+$/.test(unpadded)) return null
  if (unpadded !== digits && (split !== 8 || unpadded.length % 2)) return null
  if (split < 8) return "short"
  return alphabet.indexOf(code[0]!) < 9 && alphabet.indexOf(code[1]!) < 18
    ? "full"
    : null
}

export function decode(code: string) {
  const digits = code.replace("+", "").slice(0, 15).replace(/0+$/, "")
  let y = -90 * latScale,
    x = -180 * lonScale
  let height = 400 * latScale,
    width = 400 * lonScale
  for (let i = 0; i < digits.length;) {
    const value = alphabet.indexOf(digits[i]!)
    if (i < 10) {
      height /= 20
      width /= 20
      y += height * value
      x += width * alphabet.indexOf(digits[i + 1]!)
      i += 2
    } else {
      height /= 5
      width /= 4
      y += height * Math.floor(value / 4)
      x += width * (value % 4)
      i++
    }
  }
  return {
    lat: (y + height / 2) / latScale,
    lon: (x + width / 2) / lonScale,
    south: y / latScale,
    west: x / lonScale,
    north: (y + height) / latScale,
    east: (x + width) / lonScale,
  }
}

export function recover(code: string, lat: number, lon: number) {
  const missing = 8 - code.indexOf("+")
  const step = 20 ** (2 - missing / 2)
  const candidate = encode(lat, lon, missing).slice(0, missing) + code
  const center = decode(candidate)
  // A nearby reference can be just across a prefix boundary.
  const shift = (value: number, ref: number) =>
    value +
    (Math.abs(ref - value) > step / 2 ? Math.sign(ref - value) * step : 0)
  const y = shift(center.lat, lat)
  const x = shift(center.lon, lon === 180 ? -180 : lon)
  return (
    encode(Math.abs(y) > 90 ? center.lat : y, x, missing).slice(0, missing) +
    code
  )
}
