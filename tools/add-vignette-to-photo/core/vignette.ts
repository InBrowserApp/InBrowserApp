import { createCanvas, encodePng } from "@workspace/raster-image/png-tiles"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"

export const defaults = { light: false, strength: 55, size: 40, x: 50, y: 50 }
export function fits({ width, height }: { width: number; height: number }) {
  return Math.max(width, height) <= 8192 && width * height <= 24_000_000
}
export function draw(
  ctx: CanvasRenderingContext2D,
  photo: LoadedImageSource,
  settings: typeof defaults | null
) {
  const { width, height } = ctx.canvas
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(photo.image, 0, 0, width, height)
  if (!settings?.strength) return
  // Normalized coordinates keep the falloff elliptical at every aspect ratio.
  const { x, y, size, strength, light } = settings
  ctx.save()
  ctx.scale(width, height)
  const gradient = ctx.createRadialGradient(
    x / 100,
    y / 100,
    size / 200,
    x / 100,
    y / 100,
    Math.SQRT1_2
  )
  const color = light ? "#fff" : "#000"
  gradient.addColorStop(0, color + "0")
  gradient.addColorStop(1, color)
  ctx.globalCompositeOperation = "source-atop"
  ctx.globalAlpha = strength / 100
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1, 1)
  ctx.restore()
}

export async function renderPng(
  photo: LoadedImageSource,
  settings: typeof defaults
) {
  const { canvas, context } = createCanvas(photo)
  try {
    draw(context, photo, settings)
    return await encodePng(canvas)
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}
