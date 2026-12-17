export function parseHex(value: string) {
  const digits = value.trim().replace(/^#/, "")
  return /^[a-f\d]{6}$/i.test(digits) ? parseInt(digits, 16) : null
}

export function recolor(
  data: Uint8ClampedArray,
  source: number,
  target: number | null,
  tolerance: number
) {
  const r = source >> 16,
    g = (source >> 8) & 255,
    b = source & 255
  const limit = (3 * 255 ** 2 * tolerance ** 2) / 10000
  let count = 0
  for (let i = 0; i < data.length; i += 4) {
    if (!data[i + 3]) continue
    const dr = data[i]! - r,
      dg = data[i + 1]! - g,
      db = data[i + 2]! - b
    if (dr * dr + dg * dg + db * db > limit) continue
    count++
    if (target === null) data[i + 3] = 0
    else {
      data[i] = target >> 16
      data[i + 1] = (target >> 8) & 255
      data[i + 2] = target & 255
    }
  }
  return count
}

export function pixelHex(pixels: ImageData, x: number, y: number) {
  const i = (y * pixels.width + x) * 4
  if (!pixels.data[i + 3]) return null
  return (
    "#" +
    Array.from(pixels.data.subarray(i, i + 3), (c) =>
      c.toString(16).padStart(2, "0")
    )
      .join("")
      .toUpperCase()
  )
}

// Click coordinates are integers, but the preview bounds can be fractional.
export function pixelIndex(offset: number, size: number, pixels: number) {
  const index = Math.floor(((offset + 0.5) * pixels) / size)
  return Math.min(pixels - 1, Math.max(0, index))
}
