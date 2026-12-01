import type { Geometry, Point } from "./core/model"

type Arc = Extract<Geometry, { type: "arc" }>
const full = 2 * Math.PI
const wrapped = (angle: number) => ((angle % full) + full) % full
const direction = (center: Point, p: Point) =>
  Math.atan2(p.y - center.y, p.x - center.x)

export function circleThrough(a: Point, b: Point, c: Point) {
  const u = { x: b.x - a.x, y: b.y - a.y }
  const v = { x: c.x - a.x, y: c.y - a.y }
  const determinant = 2 * (u.x * v.y - u.y * v.x)
  if (Math.abs(determinant) < 1e-8) return
  const uu = u.x ** 2 + u.y ** 2
  const vv = v.x ** 2 + v.y ** 2
  const x = (uu * v.y - vv * u.y) / determinant
  const y = (vv * u.x - uu * v.x) / determinant
  return { center: { x: a.x + x, y: a.y + y }, radius: Math.hypot(x, y) }
}

export function arcThrough(a: Point, b: Point, c: Point): Arc | undefined {
  const circle = circleThrough(a, b, c)
  if (!circle) return
  const start = direction(circle.center, a)
  const middle = wrapped(direction(circle.center, b) - start)
  const end = wrapped(direction(circle.center, c) - start)
  return {
    ...circle,
    type: "arc",
    start,
    sweep: middle <= end ? end : end - full,
  }
}

export function arcParameter(arc: Arc, point: Point) {
  const angle = direction(arc.center, point)
  const traveled = wrapped(Math.sign(arc.sweep) * (angle - arc.start))
  const extent = Math.abs(arc.sweep)
  if (traveled <= extent) return traveled / extent
  return traveled - extent < full - traveled ? 1 : 0
}
