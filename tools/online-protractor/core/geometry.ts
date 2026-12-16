export type Point = { x: number; y: number }
export const keys = ["vertex", "first", "second"] as const
export type Key = (typeof keys)[number]
export type Points = Record<Key, Point>
export const width = 800
export const initial: Points = {
  vertex: { x: 400, y: 380 },
  first: { x: 720, y: 380 },
  second: { x: 560, y: 380 - 160 * Math.sqrt(3) },
}
export function clamp(p: Point, height: number) {
  return {
    x: Math.max(0, Math.min(width, p.x)),
    y: Math.max(0, Math.min(height, p.y)),
  }
}
export function angle({ vertex: o, first: a, second: b }: Points) {
  const ax = a.x - o.x,
    ay = a.y - o.y,
    bx = b.x - o.x,
    by = b.y - o.y
  const length = Math.min(Math.hypot(ax, ay), Math.hypot(bx, by))
  if (length < 0.001) return null
  const sweep = Math.atan2(ax * by - ay * bx, ax * bx + ay * by)
  return {
    start: Math.atan2(ay, ax),
    sweep,
    degrees: (Math.abs(sweep) * 180) / Math.PI,
    length,
  }
}
