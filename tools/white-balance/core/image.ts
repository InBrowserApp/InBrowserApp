import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { correction, isNeutral, type Settings } from "./adjust"

function surface(source: LoadedImageSource, scale = 1) {
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(source.width * scale))
  canvas.height = Math.max(1, Math.round(source.height * scale))
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("Canvas unavailable")
  // Detect canvas allocation failures before exporting a blank image.
  context.fillRect(0, 0, 1, 1)
  if (context.getImageData(0, 0, 1, 1).data[3] !== 255)
    throw new Error("Canvas size unavailable")
  context.clearRect(0, 0, 1, 1)
  context.imageSmoothingQuality = "high"
  context.drawImage(source.image, 0, 0, canvas.width, canvas.height)
  return context
}

async function example() {
  const image = new Image()
  image.src = new URL("../assets/still-life.svg", import.meta.url).href
  await image.decode()
  return { image, width: image.naturalWidth, height: image.naturalHeight }
}
function fits({ width, height }: { width: number; height: number }) {
  return width * height <= 16000000 && Math.max(width, height) <= 8192
}
export async function openImage(file?: File) {
  if (file && file.size > 64 * 1024 * 1024) throw new Error("File too large")
  const source: LoadedImageSource = file
    ? await loadStillPhotoSource(file, undefined, fits)
    : await example()
  return preview(source, file?.name ?? "still-life.svg")
}
function preview(source: LoadedImageSource, name: string) {
  try {
    if (!fits(source)) throw new Error("Too many pixels")
    const ctx = surface(
      source,
      Math.min(1, 1024 / Math.max(source.width, source.height))
    )
    const pixels = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.canvas.width = 0
    return {
      source,
      pixels,
      filename: name.replace(/\.[^.]+$/, "") || "image",
    }
  } catch (error) {
    source.cleanup?.()
    throw error
  }
}

export async function exportPng(
  source: LoadedImageSource,
  settings: Settings,
  isActive: () => boolean
) {
  const ctx = surface(source)
  const { width, height } = source
  try {
    if (!isNeutral(settings)) {
      const apply = correction(settings)
      const rows = Math.max(1, Math.floor(512000 / width))
      for (let y = 0; y < height; y += rows) {
        if (!isActive()) return null
        const part = ctx.getImageData(0, y, width, Math.min(height - y, rows))
        apply(part.data)
        ctx.putImageData(part, 0, y)
        if (y + rows < height)
          await new Promise((resolve) => setTimeout(resolve, 0))
      }
    }
    const blob = await canvasBlob(ctx.canvas, "image/png", 1)
    if (!blob) throw new Error("PNG unavailable")
    return isActive() ? blob : null
  } finally {
    ctx.canvas.width = 0
  }
}
