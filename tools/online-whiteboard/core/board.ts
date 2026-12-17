export const width = 1600
export const height = 1000
export const inks = {
  black: "#172033",
  blue: "#1d4ed8",
  red: "#dc2626",
  green: "#047857",
  purple: "#7e22ce",
}
export const sizes = { thin: 3, medium: 6, thick: 14 }
export type Tool = "pen" | "eraser" | "line" | "arrow" | "rectangle" | "ellipse"
export type Point = { x: number; y: number }
export type Mark = { tool: Tool; color: string; size: number; points: Point[] }
export function clamp(x: number, y: number) {
  return {
    x: Math.max(0, Math.min(width, x)),
    y: Math.max(0, Math.min(height, y)),
  }
}
export function extend(mark: Mark, p: Point) {
  const last = mark.points.at(-1)!
  if (last.x === p.x && last.y === p.y) return
  if (mark.tool === "pen" || mark.tool === "eraser") mark.points.push(p)
  else mark.points[1] = p
}
function paint(ctx: CanvasRenderingContext2D, mark: Mark | null) {
  if (!mark) {
    ctx.fillStyle = "#fff"
    ctx.fillRect(0, 0, width, height)
    return
  }
  const { points, tool, size, color } = mark
  const { x, y } = points[0]!
  const end = points.at(-1)!
  const dx = end.x - x,
    dy = end.y - y
  ctx.lineWidth = tool === "eraser" ? size * 5 : size
  ctx.strokeStyle = ctx.fillStyle = tool === "eraser" ? "white" : color
  ctx.lineCap = ctx.lineJoin = "round"
  ctx.beginPath()
  if (points.length === 1) {
    ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  if (tool === "rectangle") ctx.rect(x, y, dx, dy)
  else if (tool === "ellipse")
    ctx.ellipse(
      x + dx / 2,
      y + dy / 2,
      Math.abs(dx) / 2,
      Math.abs(dy) / 2,
      0,
      0,
      Math.PI * 2
    )
  else {
    ctx.moveTo(x, y)
    for (let i = 1; i < points.length; i++)
      ctx.lineTo(points[i]!.x, points[i]!.y)
    if (tool === "arrow") {
      const angle = Math.atan2(dy, dx)
      const length = Math.min(Math.hypot(dx, dy) * 0.6, 22 + size * 2)
      for (const a of [angle - 0.5, angle + 0.5]) {
        ctx.moveTo(end.x, end.y)
        ctx.lineTo(end.x - length * Math.cos(a), end.y - length * Math.sin(a))
      }
    }
  }
  ctx.stroke()
}
function surface() {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")!
  paint(ctx, null)
  return ctx
}

export class Board {
  // Keep only the most recent edits as paths. Older marks remain in the base image.
  private base = surface()
  private baseBlank = true
  private current = surface()
  private past: (Mark | null)[] = []
  private future: (Mark | null)[] = []
  get image() {
    return this.current.canvas
  }
  get canUndo() {
    return this.past.length > 0
  }
  get canRedo() {
    return this.future.length > 0
  }
  get blank() {
    return this.past.length ? this.past.at(-1) === null : this.baseBlank
  }
  commit(mark: Mark | null) {
    this.future = []
    this.past.push(mark)
    if (this.past.length > 100) {
      const oldest = this.past.shift()!
      this.baseBlank = oldest === null
      paint(this.base, oldest)
    }
    paint(this.current, mark)
  }
  undo() {
    if (!this.canUndo) return
    this.future.push(this.past.pop()!)
    this.current.drawImage(this.base.canvas, 0, 0)
    for (const mark of this.past) paint(this.current, mark)
  }
  redo() {
    if (!this.canRedo) return
    const mark = this.future.pop()!
    this.past.push(mark)
    paint(this.current, mark)
  }
  preview(canvas: HTMLCanvasElement, mark?: Mark) {
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(this.image, 0, 0)
    if (mark) paint(ctx, mark)
  }
}
