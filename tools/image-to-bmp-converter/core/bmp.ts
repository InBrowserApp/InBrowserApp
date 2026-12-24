export type Depth = 1 | 8 | 24

// Windows BITMAPINFOHEADER, uncompressed. Indexed pixels refer to RGBQUAD entries.
export function encodeBmp(
  width: number,
  height: number,
  depth: Depth,
  threshold: number,
  read: (y: number, rows: number) => Uint8ClampedArray
) {
  const colors = depth === 24 ? 0 : 2 ** depth
  const start = 54 + 4 * colors
  const stride = Math.ceil((width * depth) / 32) * 4
  const bytes = new Uint8Array(start + stride * height)
  const view = new DataView(bytes.buffer)
  const long = (at: number, n: number) => view.setUint32(at, n, true)
  view.setUint16(0, 0x4d42, true)
  long(2, bytes.length)
  long(10, start)
  long(14, 40)
  long(18, width)
  long(22, height)
  view.setUint16(26, 1, true)
  view.setUint16(28, depth, true)
  long(34, stride * height)
  long(46, colors)
  for (let i = 0; i < colors; i++) {
    const at = 54 + i * 4
    bytes.fill(depth === 1 ? i * 255 : i, at, at + 3)
  }
  // Read strips so a second full-size RGBA buffer isn't needed.
  const step = Math.max(1, Math.floor(500000 / width))
  for (let y = 0; y < height; y += step) {
    const rows = Math.min(step, height - y)
    const data = read(y, rows)
    let i = 0
    for (let row = 0; row < rows; row++) {
      const offset = start + (height - 1 - y - row) * stride
      for (let x = 0; x < width; x++, i += 4) {
        const r = data[i]!,
          g = data[i + 1]!,
          b = data[i + 2]!
        if (depth === 24) {
          const at = offset + 3 * x
          bytes[at] = b
          bytes[at + 1] = g
          bytes[at + 2] = r
        } else {
          const gray = Math.round((299 * r + 587 * g + 114 * b) / 1000)
          if (depth === 8) bytes[offset + x] = gray
          else if (gray >= threshold) {
            const at = offset + (x >> 3)
            bytes[at] = bytes[at]! | (128 >> (x & 7))
          }
        }
      }
    }
  }
  return bytes
}
