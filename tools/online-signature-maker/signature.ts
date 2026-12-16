import { includeAlphaBounds } from "@workspace/raster-image/alpha-bounds"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"

export type Point = { x: number; y: number }
export const inks = { black: "#101319", blue: "#1747ac", red: "#b91c1c" }
export const widths = { thin: 5, medium: 9, thick: 15 }
export const fonts = {
  script: "220px DancingScript, cursive",
  serif: "italic 220px serif",
  sans: "220px sans-serif",
}

export function stroke(ctx: CanvasRenderingContext2D, points: Point[]) {
  const first = points[0]!
  ctx.beginPath()
  if (points.length === 1) {
    ctx.arc(first.x, first.y, ctx.lineWidth / 2, 0, 2 * Math.PI)
    ctx.fill()
    return
  }
  ctx.moveTo(first.x, first.y)
  // Use each sample as a control point and join at the midpoints.
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i]!,
      next = points[i + 1]!
    ctx.quadraticCurveTo(p.x, p.y, (p.x + next.x) / 2, (p.y + next.y) / 2)
  }
  const last = points[points.length - 1]!
  ctx.lineTo(last.x, last.y)
  ctx.stroke()
}

export function typeName(
  ctx: CanvasRenderingContext2D,
  name: string,
  font: string
) {
  const { width, height } = ctx.canvas
  ctx.save()
  ctx.font = font
  ctx.textAlign = "center"
  ctx.textBaseline = "alphabetic"
  const metrics = ctx.measureText(name)
  const {
    actualBoundingBoxAscent: above,
    actualBoundingBoxDescent: below,
    actualBoundingBoxLeft: left,
    actualBoundingBoxRight: right,
  } = metrics
  const scale = Math.min(
    1,
    (width - 64) / (left + right),
    (height - 64) / (above + below)
  )
  ctx.translate(width / 2, height / 2)
  ctx.scale(scale, scale)
  ctx.fillText(name, (left - right) / 2, (above - below) / 2)
  ctx.restore()
}

export function exportSignature(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas
  const crop = includeAlphaBounds(
    ctx.getImageData(0, 0, width, height),
    { x: 0, y: 0 },
    null
  )
  if (!crop) return null
  const target = document.createElement("canvas")
  const margin = 8
  target.width = crop.width + 2 * margin
  target.height = crop.height + 2 * margin
  target
    .getContext("2d")!
    .drawImage(ctx.canvas, margin - crop.x, margin - crop.y)
  return canvasBlob(target, "image/png", 1)
}
