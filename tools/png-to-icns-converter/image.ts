import {
  canvasBlob,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import {
  buildIcns,
  iconSizes,
  squarePlacement,
  type Framing,
} from "./core/icon"

export function paintIcon(
  canvas: HTMLCanvasElement,
  source: LoadedImageSource,
  framing: Framing
) {
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas unavailable")
  const size = canvas.width
  const rect = squarePlacement(source.width, source.height, size, framing)
  context.clearRect(0, 0, size, size)
  context.imageSmoothingQuality = "high"
  context.drawImage(source.image, rect.x, rect.y, rect.width, rect.height)
}

export async function exportIcns(source: LoadedImageSource, framing: Framing) {
  const frames = await Promise.all(
    iconSizes.map(async (size) => {
      const canvas = document.createElement("canvas")
      canvas.width = size
      canvas.height = size
      try {
        paintIcon(canvas, source, framing)
        const png = await canvasBlob(canvas, "image/png", 1)
        if (!png) throw new Error("PNG encoding failed")
        return [size, png] as const
      } finally {
        canvas.width = canvas.height = 0
      }
    })
  )
  return buildIcns(new Map(frames))
}
