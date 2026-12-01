import {
  canvasBlob,
  loadImageSource,
} from "@workspace/raster-image/browser-canvas"
import { profile, STRIP_WIDTH, type Strip } from "./core/stitch"

export type Screenshot = {
  id: number
  file: File
  width: number
  height: number
  strip: Strip
}

export async function readScreenshot(
  file: File,
  id: number
): Promise<Screenshot> {
  const source = await loadImageSource(file)
  try {
    const canvas = document.createElement("canvas")
    canvas.width = STRIP_WIDTH
    canvas.height = source.height
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!context) throw new Error("Canvas unavailable")
    context.fillStyle = "#fff"
    context.fillRect(0, 0, STRIP_WIDTH, source.height)
    // Exclude the outer few pixels where a scrollbar can move independently.
    const margin = Math.floor(source.width * 0.02)
    context.drawImage(
      source.image,
      margin,
      0,
      source.width - 2 * margin,
      source.height,
      0,
      0,
      STRIP_WIDTH,
      source.height
    )
    const pixels = context.getImageData(0, 0, STRIP_WIDTH, source.height).data
    return {
      id,
      file,
      width: source.width,
      height: source.height,
      strip: profile(source.height, pixels),
    }
  } finally {
    source.cleanup?.()
  }
}

export async function exportStitch(
  screenshots: Screenshot[],
  regions: { top: number; height: number }[],
  height: number
) {
  const canvas = document.createElement("canvas")
  canvas.width = screenshots[0]!.width
  canvas.height = height
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("Canvas unavailable")
  context.fillRect(canvas.width - 1, height - 1, 1, 1)
  if (
    context.getImageData(canvas.width - 1, height - 1, 1, 1).data[3] !== 255
  ) {
    throw new Error("Canvas dimensions unavailable")
  }
  context.clearRect(canvas.width - 1, height - 1, 1, 1)

  let y = 0
  for (const [index, screenshot] of screenshots.entries()) {
    const region = regions[index]!
    if (region.height === 0) continue
    const source = await loadImageSource(screenshot.file)
    try {
      context.drawImage(
        source.image,
        0,
        region.top,
        canvas.width,
        region.height,
        0,
        y,
        canvas.width,
        region.height
      )
      y += region.height
    } finally {
      source.cleanup?.()
    }
  }
  const blob = await canvasBlob(canvas, "image/png", 1)
  if (blob?.type !== "image/png") throw new Error("PNG unavailable")
  return blob
}
