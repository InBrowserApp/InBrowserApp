import { colorLuminance, luminanceContrast } from "@workspace/color-contrast"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"

export async function openImage(file?: File) {
  if (!file) {
    const response = await fetch(
      new URL("../assets/example.png", import.meta.url)
    )
    file = new File([await response.blob()], "example.png", {
      type: "image/png",
    })
  }
  const source = await loadStillPhotoSource(file)
  if (source.width * source.height > 24000000) {
    source.cleanup?.()
    throw new Error("Image too large")
  }
  return { source, filename: file.name.replace(/\.[^.]+$/, "") || "image" }
}

export type Point = { x: number; y: number }
export type Tool = "arrow" | "box" | "step" | "text"
export type Mark = {
  from: Point
  to: Point
  tool: Tool
  color: string
  label: string
}
export function clamp(n: number, max: number) {
  return Math.min(max, Math.max(0, n))
}
function paintMark(
  ctx: CanvasRenderingContext2D,
  mark: Mark,
  source: LoadedImageSource
) {
  const { tool, from, to, color, label } = mark
  const { width, height } = source
  const size = Math.min(width, height) / 35
  const dx = to.x - from.x,
    dy = to.y - from.y
  ctx.beginPath()
  if (tool === "arrow" || tool === "box") {
    if (tool === "box") {
      ctx.rect(from.x, from.y, dx, dy)
    } else {
      const angle = Math.atan2(dy, dx)
      const head = Math.min(size, Math.hypot(dx, dy) * 0.45)
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
      for (const a of [angle - 0.52, angle + 0.52]) {
        ctx.moveTo(to.x, to.y)
        ctx.lineTo(to.x - head * Math.cos(a), to.y - head * Math.sin(a))
      }
    }
    ctx.strokeStyle = "#fff"
    ctx.lineWidth = size * 0.35
    ctx.stroke()
    ctx.strokeStyle = color
    ctx.lineWidth = size * 0.22
    ctx.stroke()
    return
  }
  const numbered = tool === "step"
  ctx.font = "bold " + size + "px sans-serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  const h = size * 1.8
  const w = numbered ? h : Math.min(width, ctx.measureText(label).width + size)
  const x = clamp(to.x - w / 2, width - w)
  const y = clamp(to.y - h / 2, height - h)
  ctx.roundRect(x, y, w, h, numbered ? h / 2 : size * 0.25)
  ctx.fillStyle = color
  ctx.fill()
  ctx.lineWidth = size * 0.08
  ctx.strokeStyle = "white"
  ctx.stroke()
  const rgb = parseInt(color.slice(1), 16)
  const light = colorLuminance({
    r: rgb >> 16,
    g: (rgb >> 8) & 255,
    b: rgb & 255,
  })
  ctx.fillStyle =
    luminanceContrast(light, 0) > luminanceContrast(light, 1)
      ? "black"
      : "white"
  ctx.fillText(label, x + w / 2, y + h / 2, w - size * 0.4)
}

export function draw(
  canvas: HTMLCanvasElement,
  source: LoadedImageSource,
  marks: Mark[],
  cursor?: Point
) {
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas unavailable")
  // The detached export canvas does not inherit the page direction.
  ctx.direction = document.documentElement.dir === "rtl" ? "rtl" : "ltr"
  ctx.lineJoin = "round"
  ctx.lineCap = "round"
  ctx.setTransform(
    canvas.width / source.width,
    0,
    0,
    canvas.height / source.height,
    0,
    0
  )
  ctx.clearRect(0, 0, source.width, source.height)
  ctx.drawImage(source.image, 0, 0)
  for (const mark of marks) paintMark(ctx, mark, source)
  if (cursor) {
    const { x, y } = cursor
    const d = Math.min(source.width, source.height) / 45
    ctx.beginPath()
    ctx.moveTo(x - d, y)
    ctx.lineTo(x + d, y)
    ctx.moveTo(x, y - d)
    ctx.lineTo(x, y + d)
    ctx.strokeStyle = "white"
    ctx.lineWidth = d * 0.24
    ctx.stroke()
    ctx.strokeStyle = "black"
    ctx.lineWidth = d * 0.1
    ctx.stroke()
  }
}

export async function exportPng(source: LoadedImageSource, marks: Mark[]) {
  const canvas = document.createElement("canvas")
  canvas.width = source.width
  canvas.height = source.height
  try {
    draw(canvas, source, marks)
    const blob = await canvasBlob(canvas, "image/png", 1)
    if (!blob) throw new Error("PNG unavailable")
    return blob
  } finally {
    canvas.width = 0
  }
}
