// Light ink coverage to dense ink coverage, always one ASCII character per cell.
const ramp = " .:-=+*#%@"

export function characters(
  pixels: Uint8ClampedArray,
  columns: number,
  dark: boolean
) {
  let text = ""
  for (let i = 0; i < pixels.length; i += 4) {
    if (i && i % (columns * 4) === 0) text += "\n"
    const light =
      (pixels[i]! * 0.2126 +
        pixels[i + 1]! * 0.7152 +
        pixels[i + 2]! * 0.0722) /
      255
    const coverage = ((dark ? light : 1 - light) * pixels[i + 3]!) / 255
    text += ramp[Math.round(coverage * (ramp.length - 1))]
  }
  return text
}

export function renderArt(
  image: HTMLCanvasElement,
  columns: number,
  dark: boolean
) {
  const rows = Math.max(
    1,
    Math.round((columns * image.height) / (2 * image.width))
  )
  if (rows > 320) return null
  const canvas = document.createElement("canvas")
  canvas.width = columns
  canvas.height = rows
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(image, 0, 0, columns, rows)
  const text = characters(
    ctx.getImageData(0, 0, columns, rows).data,
    columns,
    dark
  )
  return { rows, text }
}
