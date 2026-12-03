export type Point = { x: number; y: number }
export type Rect = { left: number; top: number; right: number; bottom: number }
export type Cover = {
  kind: "email" | "phone" | "order" | "manual"
  rect: Rect
}

export function clamp(value: number) {
  return Math.min(1, Math.max(0, value))
}

export function rectangle(a: Point, b: Point): Rect {
  return {
    left: Math.min(a.x, b.x),
    top: Math.min(a.y, b.y),
    right: Math.max(a.x, b.x),
    bottom: Math.max(a.y, b.y),
  }
}

export function coverPixels(rect: Rect, width: number, height: number) {
  const x = Math.floor(rect.left * width)
  const y = Math.floor(rect.top * height)
  return [
    x,
    y,
    Math.ceil(rect.right * width) - x,
    Math.ceil(rect.bottom * height) - y,
  ] as const
}
