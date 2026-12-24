import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
export const gradients = {
  ocean: ["#68e4f5", "#7493ff", "#9f64e8"],
  sunset: ["#ffdc8d", "#fc847e", "#bc63be"],
  mint: ["#f0f9a9", "#67e3bd", "#2498bd"],
  slate: ["#637b93", "#34445d", "#151e33"],
}
export type Background = keyof typeof gradients | "solid" | "transparent"
export const backgrounds: Background[] = [
  "ocean",
  "sunset",
  "mint",
  "slate",
  "solid",
  "transparent",
]
type Size = { width: number; height: number }
export function fits({ width, height }: Size) {
  return Math.max(width, height) <= 8192 && width * height <= 24_000_000
}
export function size({ width, height }: Size, padding: number) {
  return { width: width + 2 * padding, height: height + 2 * padding }
}
export function defaults(photo: Size) {
  const short = Math.min(photo.width, photo.height)
  let padding = Math.max(100, Math.round(short * 0.4))
  while (padding > 0 && !fits(size(photo, padding))) padding--
  return {
    maxPadding: padding,
    padding: Math.min(padding, Math.max(1, Math.round(short * 0.12))),
    radius: Math.round(short * 0.025),
    shadow: 40,
    background: "ocean" as Background,
    color: "#e0e7ff",
  }
}
export function draw(
  canvas: HTMLCanvasElement,
  photo: LoadedImageSource,
  settings: ReturnType<typeof defaults>,
  preview = false
) {
  const { padding, radius, shadow, background, color } = settings
  const { width, height } = size(photo, padding)
  const scale = preview ? Math.min(1, 1440 / Math.max(width, height)) : 1
  canvas.width = Math.max(1, Math.round(width * scale))
  canvas.height = Math.max(1, Math.round(height * scale))
  const ctx = canvas.getContext("2d")!
  ctx.fillRect(0, 0, 1, 1)
  if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255)
    throw Error("Canvas unavailable")
  ctx.clearRect(0, 0, 1, 1)
  ctx.scale(canvas.width / width, canvas.height / height)
  if (background !== "transparent") {
    if (background === "solid") ctx.fillStyle = color
    else {
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradients[background].forEach((stop, i) =>
        gradient.addColorStop(i / 2, stop)
      )
      ctx.fillStyle = gradient
    }
    ctx.fillRect(0, 0, width, height)
  }
  const frame = new Path2D()
  frame.roundRect(padding, padding, photo.width, photo.height, radius)
  if (shadow && padding) {
    ctx.save()
    // Draw only the outside shadow so transparent screenshot pixels stay clear.
    const outside = new Path2D(frame)
    outside.rect(0, 0, width, height)
    ctx.clip(outside, "evenodd")
    const blur = Math.min(photo.width, photo.height) * scale * 0.045
    ctx.shadowBlur = blur
    ctx.shadowOffsetY = blur * 0.42
    ctx.shadowColor = "rgba(0,0,0," + shadow / 100 + ")"
    ctx.fillStyle = "#000"
    ctx.fill(frame)
    ctx.restore()
  }
  ctx.clip(frame)
  ctx.drawImage(photo.image, padding, padding, photo.width, photo.height)
}
