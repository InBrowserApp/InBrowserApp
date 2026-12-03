import {
  canvasBlob,
  loadImageSource,
} from "@workspace/raster-image/browser-canvas"
import { coverPixels, type Cover } from "./regions"

// Pixel alignment and original dimensions are verified in Chromium.
/* v8 ignore start */
export async function screenshotPng(file: File, covers: readonly Cover[]) {
  const source = await loadImageSource(file)
  try {
    const canvas = document.createElement("canvas")
    canvas.width = source.width
    canvas.height = source.height
    const context = canvas.getContext("2d")!
    context.drawImage(source.image, 0, 0)
    context.fillStyle = "#000"
    for (const cover of covers) {
      context.fillRect(...coverPixels(cover.rect, source.width, source.height))
    }
    const png = await canvasBlob(canvas, "image/png", 1)
    if (!png) throw new Error("Could not render PNG")
    return { png, width: source.width, height: source.height }
  } finally {
    source.cleanup?.()
  }
}
/* v8 ignore stop */
