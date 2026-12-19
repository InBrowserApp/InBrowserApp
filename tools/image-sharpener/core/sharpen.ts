// A 3×3 binomial blur with replicated edges. Weight colors by opacity
// so fully transparent neighbors do not introduce dark or colored fringes.
export function sharpenRows(
  source: ImageData,
  output: ImageData,
  top: number,
  amount: number
) {
  const { width, height, data } = source
  const factor = amount / 100
  for (let y = top; y < top + output.height; y++) {
    for (let x = 0; x < width; x++) {
      const center = 4 * (y * width + x)
      const dest = center - 4 * top * width
      output.data[dest + 3] = data[center + 3]!
      if (!data[center + 3]) {
        output.data.fill(0, dest, dest + 3)
        continue
      }
      let weight = 0,
        r = 0,
        g = 0,
        b = 0
      for (let dy = -1; dy <= 1; dy++) {
        const row = Math.min(height - 1, Math.max(0, y + dy)) * width
        for (let dx = -1; dx <= 1; dx++) {
          const offset = 4 * (row + Math.min(width - 1, Math.max(0, x + dx)))
          const w = data[offset + 3]! * (dx === 0 ? 2 : 1) * (dy === 0 ? 2 : 1)
          weight += w
          r += w * data[offset]!
          g += w * data[offset + 1]!
          b += w * data[offset + 2]!
        }
      }
      const red = data[center]!,
        green = data[center + 1]!,
        blue = data[center + 2]!
      output.data[dest] = red + (red - r / weight) * factor
      output.data[dest + 1] = green + (green - g / weight) * factor
      output.data[dest + 2] = blue + (blue - b / weight) * factor
    }
  }
}
