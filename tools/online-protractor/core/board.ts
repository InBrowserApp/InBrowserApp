import {
  loadStillPhotoSource,
  canvasBlob,
} from "@workspace/raster-image/browser-canvas"
import { angle, width, keys, type Points, type Key } from "./geometry"

export async function background(file: File) {
  const source = await loadStillPhotoSource(file)
  try {
    const height = Math.max(
      500,
      Math.min(960, Math.round((width * source.height) / source.width))
    )
    const canvas = document.createElement("canvas")
    canvas.width = width * 2
    canvas.height = height * 2
    const scale = Math.min(
      (canvas.width - 96) / source.width,
      (canvas.height - 96) / source.height
    )
    const w = source.width * scale,
      h = source.height * scale
    const ctx = canvas.getContext("2d")!
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(
      source.image,
      (canvas.width - w) / 2,
      (canvas.height - h) / 2,
      w,
      h
    )
    return { canvas, height, name: file.name }
  } finally {
    source.cleanup?.()
  }
}
export function draw(
  canvas: HTMLCanvasElement,
  photo: HTMLCanvasElement | undefined,
  points: Points,
  selected: Key
) {
  const ctx = canvas.getContext("2d")!
  const height = canvas.height / 2
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, width, height)
  if (photo) ctx.drawImage(photo, 0, 0, width, height)
  else {
    ctx.beginPath()
    for (let i = 0; i <= width; i += 40) {
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
    }
    for (let i = 0; i <= height; i += 40) {
      ctx.moveTo(0, i)
      ctx.lineTo(width, i)
    }
    ctx.strokeStyle = "#8493a533"
    ctx.lineWidth = 1
    ctx.stroke()
  }
  const o = points.vertex
  const info = angle(points)
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  if (info) {
    const { start, sweep, length } = info
    ctx.beginPath()
    ctx.moveTo(o.x, o.y)
    ctx.arc(
      o.x,
      o.y,
      Math.min(94, length * 0.75),
      start,
      start + sweep,
      sweep < 0
    )
    ctx.closePath()
    ctx.fillStyle = "#38bdf84d"
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = "#0284c7"
    ctx.stroke()
  }
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.moveTo(points.first.x, points.first.y)
  ctx.lineTo(o.x, o.y)
  ctx.lineTo(points.second.x, points.second.y)
  ctx.strokeStyle = "#fff"
  ctx.lineWidth = 8
  ctx.stroke()
  ctx.strokeStyle = "#0369a1"
  ctx.lineWidth = 4
  ctx.stroke()
  if (!photo && info) {
    const direction = info.sweep > 0 ? 1 : -1
    ctx.beginPath()
    ctx.arc(
      o.x,
      o.y,
      248,
      info.start,
      info.start + direction * Math.PI,
      direction < 0
    )
    ctx.font = "600 21px system-ui"
    ctx.fillStyle = "#475569"
    ctx.strokeStyle = "#fff"
    ctx.lineWidth = 6
    for (let i = 0; i <= 180; i += 2) {
      const r = info.start + (direction * i * Math.PI) / 180
      const x = Math.cos(r),
        y = Math.sin(r)
      const end = i % 10 ? 239 : 229
      ctx.moveTo(o.x + x * 248, o.y + y * 248)
      ctx.lineTo(o.x + x * end, o.y + y * end)
      if (i % 30 === 0) {
        const tx = o.x + x * 202,
          ty = o.y + y * 202
        ctx.strokeText(String(i), tx, ty)
        ctx.fillText(String(i), tx, ty)
      }
    }
    ctx.lineWidth = 2
    ctx.strokeStyle = "#64748b"
    ctx.stroke()
  }
  for (const key of keys) {
    const { x, y } = points[key]
    ctx.beginPath()
    ctx.arc(x, y, 13, 0, Math.PI * 2)
    ctx.lineWidth = 9
    ctx.strokeStyle = "#fff"
    ctx.stroke()
    ctx.lineWidth = 5
    ctx.strokeStyle = key === selected ? "#e05209" : "#0369a1"
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, Math.PI * 2)
    ctx.fillStyle = ctx.strokeStyle
    ctx.fill()
    const label = { vertex: "O", first: "A", second: "B" }[key]
    const lx = Math.min(width - 16, Math.max(16, x)),
      ly =
        y < 54 || (key === "vertex" && y < height - 54 && !info)
          ? y + 36
          : y - 36
    ctx.font = "bold 24px system-ui"
    ctx.lineWidth = 6
    ctx.strokeStyle = "#fff"
    ctx.strokeText(label, lx, ly)
    ctx.fillText(label, lx, ly)
  }
}
export async function exportView(canvas: HTMLCanvasElement, text: string) {
  const output = document.createElement("canvas")
  output.width = canvas.width
  output.height = canvas.height + 96
  const ctx = output.getContext("2d")!
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, output.width, output.height)
  ctx.fillStyle = getComputedStyle(canvas).backgroundColor
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(canvas, 0, 0)
  ctx.fillStyle = "#0369a1"
  ctx.font = "bold 56px system-ui"
  ctx.textAlign = "center"
  ctx.fillText(text, output.width / 2, output.height - 27)
  return canvasBlob(output, "image/png", 1)
}
