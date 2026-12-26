// Integer luma after compositing onto white paper.
function gray(data: Uint8ClampedArray, i: number) {
  const luma = 299 * data[i]! + 587 * data[i + 1]! + 114 * data[i + 2]!
  return Math.floor(
    (255 * 255000 - (255000 - luma) * data[i + 3]! + 127500) / 255000
  )
}

export function cleanRows(
  { data, width, height }: ImageData,
  sensitivity: number
) {
  // Track a moving square of paper around each pixel. Only the column sums
  // persist between consecutive strips, even for a full-resolution page.
  const radius = Math.max(8, Math.round(Math.min(width, height) / 50))
  const columns = new Int32Array(width)
  const cutoff = 7000 + 28 * sensitivity
  function row(y: number, sign: number) {
    let i = y * width * 4
    for (let x = 0; x < width; x++, i += 4)
      columns[x] = columns[x]! + sign * gray(data, i)
  }
  for (let y = 0; y < Math.min(radius, height); y++) row(y, 1)
  return (output: ImageData, top: number) => {
    let dest = 0
    for (let y = top; y < top + output.height; y++) {
      if (y + radius < height) row(y + radius, 1)
      if (y > radius) row(y - radius - 1, -1)
      const h = Math.min(height, y + radius + 1) - Math.max(0, y - radius)
      let sum = 0
      for (let x = 0; x < Math.min(radius, width); x++) sum += columns[x]!
      for (let x = 0; x < width; x++) {
        if (x + radius < width) sum += columns[x + radius]!
        if (x > radius) sum -= columns[x - radius - 1]!
        const w = Math.min(width, x + radius + 1) - Math.max(0, x - radius)
        // Keep solid black strokes even when they fill the entire window.
        const value = gray(data, (y * width + x) * 4)
        const ink = value < 36 || value * w * h * 10000 < sum * cutoff
        const bit = ink ? 0 : 255
        output.data[dest++] = bit
        output.data[dest++] = bit
        output.data[dest++] = bit
        output.data[dest++] = 255
      }
    }
  }
}
