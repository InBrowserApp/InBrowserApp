// Write consecutive strips of full-width rows. Keep one vertical sum per
// column and slide a horizontal window over those sums for each output row.
export function createBoxBlur(
  input: Uint8ClampedArray,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.max(1, Math.round(radius))
  const area = (2 * r + 1) ** 2
  const stride = 4 * width
  const columns = new Float64Array(stride)
  let y = 0
  function addRow(row: number, sign: number) {
    const start = Math.max(0, Math.min(height - 1, row)) * stride
    for (let i = 0; i < stride; i += 4) {
      const j = start + i
      // Keep the alpha products exact until the final division.
      const a = input[j + 3]! * sign
      columns[i]! += input[j]! * a
      columns[i + 1]! += input[j + 1]! * a
      columns[i + 2]! += input[j + 2]! * a
      columns[i + 3]! += a
    }
  }
  for (let row = -r; row <= r; row++) addRow(row, 1)
  return (output: Uint8ClampedArray) => {
    for (let offset = 0; offset < output.length; offset += stride, y++) {
      if (y > 0) {
        addRow(y - r - 1, -1)
        addRow(y + r, 1)
      }
      let red = 0,
        green = 0,
        blue = 0,
        alpha = 0
      function addColumn(x: number, sign: number) {
        const i = Math.max(0, Math.min(width - 1, x)) * 4
        red += columns[i]! * sign
        green += columns[i + 1]! * sign
        blue += columns[i + 2]! * sign
        alpha += columns[i + 3]! * sign
      }
      for (let x = -r; x < r; x++) addColumn(x, 1)
      for (let x = 0; x < width; x++) {
        addColumn(x + r, 1)
        const i = offset + x * 4
        output[i] = alpha ? red / alpha : 0
        output[i + 1] = alpha ? green / alpha : 0
        output[i + 2] = alpha ? blue / alpha : 0
        output[i + 3] = alpha / area
        addColumn(x - r, -1)
      }
    }
  }
}

export function blurPixels(
  input: Uint8ClampedArray,
  width: number,
  height: number,
  radius: number
) {
  const output = new Uint8ClampedArray(input.length)
  createBoxBlur(input, width, height, radius)(output)
  return output
}
