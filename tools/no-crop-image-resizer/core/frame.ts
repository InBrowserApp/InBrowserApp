import { blurPixels } from "@tool/image-redactor/blur"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"

export const formats = [
  { ratio: "1:1", width: 1080, height: 1080 },
  { ratio: "4:5", width: 1080, height: 1350 },
  { ratio: "3:4", width: 1080, height: 1440 },
  { ratio: "9:16", width: 1080, height: 1920 },
  { ratio: "16:9", width: 1920, height: 1080 },
]
export const defaults = { format: 0, size: 100, blur: 44 }
type Size = { width: number; height: number }
export function fits({ width, height }: Size) {
  return width * height <= 24_000_000 && Math.max(width, height) <= 8192
}

export function placement(photo: Size, frame: Size, size: number) {
  const scale =
    (Math.min(frame.width / photo.width, frame.height / photo.height) * size) /
    100
  const width = Math.max(1, Math.round(photo.width * scale))
  const height = Math.max(1, Math.round(photo.height * scale))
  return {
    x: Math.floor((frame.width - width) / 2),
    y: Math.floor((frame.height - height) / 2),
    width,
    height,
  }
}

export function draw(
  ctx: CanvasRenderingContext2D,
  photo: LoadedImageSource,
  settings: typeof defaults
) {
  const { width, height } = ctx.canvas
  // Blur a smaller backdrop twice for soft edges without relying on Canvas filter support.
  const backdrop = document.createElement("canvas")
  const w = Math.round(width / 4)
  backdrop.width = w
  const h = Math.round(height / 4)
  backdrop.height = h
  const bg = backdrop.getContext("2d")!
  bg.fillStyle = "#fff"
  bg.fillRect(0, 0, w, h)
  const scale = Math.max(w / photo.width, h / photo.height)
  const sw = w / scale,
    sh = h / scale
  bg.drawImage(
    photo.image,
    (photo.width - sw) / 2,
    (photo.height - sh) / 2,
    sw,
    sh,
    0,
    0,
    w,
    h
  )
  const pixels = bg.getImageData(0, 0, w, h)
  const radius = settings.blur / 4
  const soft = blurPixels(pixels.data, w, h, radius)
  pixels.data.set(blurPixels(soft, w, h, radius))
  bg.putImageData(pixels, 0, 0)
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(backdrop, 0, 0, width, height)
  const box = placement(photo, ctx.canvas, settings.size)
  ctx.drawImage(photo.image, box.x, box.y, box.width, box.height)
}
