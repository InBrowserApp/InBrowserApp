export const maxWidth = 64
export function fits({ width, height }: { width: number; height: number }) {
  return Math.max(width, height) <= 6000 && width * height <= 6000000
}

// Cache the squared Euclidean distance to the silhouette, including room
// for the widest outline. Larger distances never contribute to the stroke.
export function distances({ width, height, data }: ImageData) {
  const stride = width + 2 * maxWidth
  const rows = height + 2 * maxWidth
  const far = (maxWidth + 1) ** 2
  let inside = false
  let outside = false
  for (let i = 3; i < data.length; i += 4) {
    if (data[i]! >= 128) inside = true
    else outside = true
    if (inside && outside) break
  }
  if (!inside) return "empty"
  if (!outside) return "opaque"
  const map = new Uint16Array(stride * rows).fill(far)
  // Nearest foreground pixel in each column, looking both ways.
  for (let x = 0; x < width; x++) {
    const column = x + maxWidth
    let last = -rows
    for (let y = 0; y < rows; y++) {
      const src = y - maxWidth
      if (src >= 0 && src < height && data[(src * width + x) * 4 + 3]! >= 128)
        last = y
      if (y - last <= maxWidth) map[y * stride + column] = (y - last) ** 2
    }
    last = 2 * rows
    for (let y = rows - 1; y >= 0; y--) {
      const i = y * stride + column
      if (map[i] === 0) last = y
      else if (last - y <= maxWidth) map[i] = Math.min(map[i]!, (last - y) ** 2)
    }
  }
  // In each row a column q contributes vertical[q] + (x-q)^2.
  // Keep only the parabolas on the lower envelope and their intersections.
  const sites = new Int32Array(stride)
  const starts = new Float64Array(stride)
  const vertical = new Uint16Array(stride)
  for (let offset = 0; offset < map.length; offset += stride) {
    vertical.set(map.subarray(offset, offset + stride))
    let k = -1
    for (let q = 0; q < stride; q++) {
      if (vertical[q] === far) continue
      let start = -Infinity
      while (k >= 0) {
        const p = sites[k]!
        start = (vertical[q]! - vertical[p]! + q * q - p * p) / (2 * (q - p))
        if (start > starts[k]!) break
        k--
      }
      sites[++k] = q
      starts[k] = k === 0 ? -Infinity : start
    }
    if (k < 0) continue
    let j = 0
    for (let x = 0; x < stride; x++) {
      while (j < k && x >= starts[j + 1]!) j++
      const p = sites[j]!
      map[offset + x] = Math.min(far, vertical[p]! + (x - p) ** 2)
    }
  }
  return map
}

export function paint(
  dst: ImageData,
  map: Uint16Array,
  width: number,
  hex: string
) {
  const stride = dst.width + 2 * (maxWidth - width)
  const color = parseInt(hex.slice(1), 16)
  const { data } = dst
  for (let y = 0; y < dst.height; y++) {
    const row = (y + maxWidth - width) * stride + maxWidth - width
    for (let x = 0; x < dst.width; x++) {
      const d = map[row + x]!
      if (d >= (width + 1) ** 2) continue
      const i = (y * dst.width + x) * 4
      data[i] = color >> 16
      data[i + 1] = (color >> 8) & 255
      data[i + 2] = color & 255
      data[i + 3] = d <= width * width ? 255 : 255 * (width + 1 - Math.sqrt(d))
    }
  }
}
