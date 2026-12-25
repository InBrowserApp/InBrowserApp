// The editor supplies consecutive strips. Carry the diffusion across strip boundaries.
export function ditherRows(source: ImageData, strength: number) {
  const { width, data } = source
  const scale = strength / (100 * 16)
  // A spare cell on each side discards contributions outside the image.
  let current = new Float64Array(width + 2)
  let next = new Float64Array(width + 2)
  return (output: ImageData, top: number) => {
    const pixels = output.data
    let i = top * width * 4
    let dest = 0
    for (let y = 0; y < output.height; y++) {
      for (let x = 1; x <= width; x++, i += 4) {
        const luma =
          (299 * data[i]! + 587 * data[i + 1]! + 114 * data[i + 2]!) / 1000
        const value = 255 + (luma - 255) * (data[i + 3]! / 255) + current[x]!
        const bit = value < 127.5 ? 0 : 255
        pixels[dest++] = bit
        pixels[dest++] = bit
        pixels[dest++] = bit
        pixels[dest++] = 255
        const error = (value - bit) * scale
        current[x + 1]! += error * 7
        next[x - 1]! += error * 3
        next[x]! += error * 5
        next[x + 1]! += error
      }
      const previous = current
      current = next
      next = previous
      next.fill(0)
    }
  }
}
