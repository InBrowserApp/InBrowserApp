export const defaults = { ink: "#000000", paper: "#ffffff" }

function rgb(hex: string) {
  const color = Number.parseInt(hex.slice(1), 16)
  return [color >> 16, (color >> 8) & 255, color & 255]
}

// Fill pixels from the center out. Pixels at the same radius share the
// remaining ink equally, so the dot stays symmetric at every tone.
function screenCell(width: number, height: number) {
  const radii = Array.from(
    { length: width * height },
    (_, i) =>
      ((i % width) - (width - 1) / 2) ** 2 +
      (Math.floor(i / width) - (height - 1) / 2) ** 2
  )
  const rings = new Map<number, { start: number; count: number }>()
  const sorted = [...radii].sort((a, b) => a - b)
  sorted.forEach((radius, start) => {
    const ring = rings.get(radius)
    if (ring) ring.count++
    else rings.set(radius, { start, count: 1 })
  })
  return radii.map((radius) => rings.get(radius)!)
}

export function halftoneRows(
  source: ImageData,
  spacing: number,
  colors: typeof defaults
) {
  const { width, height, data } = source
  const ink = rgb(colors.ink)
  const paper = rgb(colors.paper)
  // Only the last column and row can have smaller cells.
  const cells = new Map<number, ReturnType<typeof screenCell>>()
  return (output: ImageData, top: number) => {
    const bottom = top + output.height
    for (let y = top - (top % spacing); y < bottom; y += spacing) {
      const h = Math.min(spacing, height - y)
      for (let x = 0; x < width; x += spacing) {
        const w = Math.min(spacing, width - x)
        const key = h * (spacing + 1) + w
        let cell = cells.get(key)
        if (!cell) {
          cell = screenCell(w, h)
          cells.set(key, cell)
        }
        // Read the entire cell even if the output strip cuts through a dot.
        let darkness = 0
        for (let dy = 0; dy < h; dy++) {
          let i = ((y + dy) * width + x) * 4
          for (let dx = 0; dx < w; dx++, i += 4) {
            const luma =
              299 * data[i]! + 587 * data[i + 1]! + 114 * data[i + 2]!
            darkness += (255000 - luma) * data[i + 3]!
          }
        }
        const area = darkness / (255000 * 255)
        for (let row = Math.max(top, y); row < Math.min(y + h, bottom); row++) {
          let dest = ((row - top) * width + x) * 4
          for (let dx = 0; dx < w; dx++) {
            const { start, count } = cell[(row - y) * w + dx]!
            const amount = Math.min(1, Math.max(0, (area - start) / count))
            for (let c = 0; c < 3; c++) {
              output.data[dest++] = Math.round(
                paper[c]! + (ink[c]! - paper[c]!) * amount
              )
            }
            output.data[dest++] = 255
          }
        }
      }
    }
  }
}
