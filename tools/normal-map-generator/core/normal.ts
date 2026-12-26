export type Options = { directX: boolean; invert: boolean; wrap: boolean }

// The shared editor calls this in consecutive strips. Keep just three height rows.
export function normalRows(
  source: ImageData,
  strength: number,
  { directX, invert, wrap }: Options
) {
  const { width, height, data } = source
  const scale = (invert ? -strength : strength) / (8 * 1000 * 255 * 255)
  const yScale = directX ? -scale : scale
  function read(row: Float64Array, y: number) {
    let i = y * width * 4
    for (let x = 1; x <= width; x++, i += 4) {
      row[x] =
        (299 * data[i]! + 587 * data[i + 1]! + 114 * data[i + 2]!) *
        data[i + 3]!
    }
    row[0] = row[wrap ? width : 1]!
    row[width + 1] = row[wrap ? 1 : width]!
  }
  let above = new Float64Array(width + 2)
  let current = new Float64Array(width + 2)
  let below = new Float64Array(width + 2)
  read(above, wrap ? height - 1 : 0)
  read(current, 0)
  return (output: ImageData, top: number) => {
    let dest = 0
    const out = output.data
    for (let y = top; y < top + output.height; y++) {
      read(below, y + 1 < height ? y + 1 : wrap ? 0 : y)
      for (let x = 1; x <= width; x++) {
        const l = x - 1,
          r = x + 1
        // Image rows run downward, while tangent-space +Y points up in OpenGL.
        const nx =
          (above[l]! -
            above[r]! +
            2 * (current[l]! - current[r]!) +
            below[l]! -
            below[r]!) *
          scale
        const ny =
          (below[l]! -
            above[l]! +
            2 * (below[x]! - above[x]!) +
            below[r]! -
            above[r]!) *
          yScale
        const factor = 127.5 / Math.sqrt(1 + nx * nx + ny * ny)
        out[dest++] = 127.5 + nx * factor
        out[dest++] = 127.5 + ny * factor
        out[dest++] = 127.5 + factor
        out[dest++] = 255
      }
      const old = above
      above = current
      current = below
      below = old
    }
  }
}
