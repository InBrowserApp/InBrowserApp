import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"

type Size = { width: number; height: number }
export function fits({ width, height }: Size) {
  return (
    width * height <= 12_000_000 &&
    Math.min(width, height) >= 8 &&
    Math.max(width, height) <= 8192
  )
}
export function tileSize({ width, height }: Size, percent: number) {
  const size = (n: number) =>
    n -
    Math.max(3, Math.min(Math.floor(n / 2), Math.round((n * percent) / 100)))
  return { width: size(width), height: size(height) }
}

// Move a strip from the far edge over the near edge. At the wrap point
// consecutive samples come from adjacent pixels in the original image.
export function blend(pixels: ImageData, tile: Size) {
  const { data, width, height } = pixels
  function strip(
    overlap: number,
    lines: number,
    offset: number,
    step: number,
    stride: number
  ) {
    for (let i = 0; i < overlap; i++) {
      const t = i / (overlap - 1)
      const weight = t * t * (3 - 2 * t)
      for (let j = 0; j < lines; j++) {
        const a = 4 * (i * step + j * stride)
        const b = a + offset * 4
        // Weight by alpha so invisible colors cannot bleed into the join.
        const near = data[a + 3]! * weight
        const far = data[b + 3]! * (1 - weight)
        const alpha = near + far
        for (let c = 0; c < 3; c++)
          data[a + c] = alpha
            ? (data[a + c]! * near + data[b + c]! * far) / alpha
            : 0
        data[a + 3] = alpha
      }
    }
  }
  strip(width - tile.width, height, tile.width, 1, width)
  // Reuse the horizontal blend in the corners.
  strip(height - tile.height, tile.width, tile.height * width, width, 1)
}

export function render(
  photo: LoadedImageSource,
  percent: number,
  preview = false
) {
  const canvas = document.createElement("canvas")
  const scale = preview
    ? Math.min(1, 1200 / Math.max(photo.width, photo.height))
    : 1
  const width = (canvas.width = Math.max(8, Math.round(photo.width * scale)))
  const height = (canvas.height = Math.max(8, Math.round(photo.height * scale)))
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(photo.image, 0, 0, width, height)
  if (percent) {
    const pixels = ctx.getImageData(0, 0, width, height)
    const tile = tileSize(canvas, percent)
    blend(pixels, tile)
    canvas.width = tile.width
    canvas.height = tile.height
    ctx.putImageData(pixels, 0, 0)
  }
  return canvas
}
