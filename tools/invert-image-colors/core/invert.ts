import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"

export function invert(data: Uint8ClampedArray) {
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 - data[i]!
    data[i + 1] = 255 - data[i + 1]!
    data[i + 2] = 255 - data[i + 2]!
  }
}

export const sample = new URL("../assets/lake.svg", import.meta.url).href
async function example() {
  const image = new Image()
  image.src = sample
  await image.decode()
  return { image, width: image.naturalWidth, height: image.naturalHeight }
}
function fits({ width, height }: { width: number; height: number }) {
  return width * height <= 12000000 && Math.max(width, height) <= 8192
}
export async function processImage(
  file: File | undefined,
  active: () => boolean
) {
  if (file && file.size > 64 * 1024 * 1024) throw Error("File too large")
  const source: LoadedImageSource = file
    ? await loadStillPhotoSource(file, undefined, fits)
    : await example()
  return renderImage(source, active)
}
async function renderImage(source: LoadedImageSource, active: () => boolean) {
  const canvas = document.createElement("canvas")
  const { width, height } = source
  try {
    if (!fits(source)) throw Error("Image too large")
    if (!active()) return null
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) throw Error("Missing canvas context")
    // Some browsers return a context even when the backing store is unavailable.
    ctx.fillRect(0, 0, 1, 1)
    if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255)
      throw Error("Canvas allocation failed")
    ctx.clearRect(0, 0, 1, 1)
    ctx.drawImage(source.image, 0, 0, width, height)
    const rows = Math.floor(512000 / width)
    for (let y = 0; y < height; y += rows) {
      if (y) {
        await new Promise((resolve) => setTimeout(resolve, 0))
        if (!active()) return null
      }
      const strip = ctx.getImageData(0, y, width, Math.min(rows, height - y))
      invert(strip.data)
      ctx.putImageData(strip, 0, y)
    }
    const png = await canvasBlob(canvas, "image/png", 1)
    return { png, width, height }
  } finally {
    canvas.width = 0
    source.cleanup?.()
  }
}
