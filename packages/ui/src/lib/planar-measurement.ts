export type Point = readonly [x: number, y: number]
export type Mode = "distance" | "area"

export const units = [
  { symbol: "mm", millimeters: 1, label: "millimeters" },
  { symbol: "cm", millimeters: 10, label: "centimeters" },
  { symbol: "m", millimeters: 1000, label: "meters" },
  { symbol: "in", millimeters: 25.4, label: "inches" },
  { symbol: "ft", millimeters: 304.8, label: "feet" },
] as const

export function distanceBetween(a: Point, b: Point) {
  return Math.hypot(b[0] - a[0], b[1] - a[1])
}

export function measure(mode: Mode, points: Point[], scale: number) {
  if (mode === "distance") {
    if (points.length < 2) return
    return { distance: distanceBetween(points[0]!, points[1]!) * scale }
  }
  if (points.length < 3) return
  const [originX, originY] = points[0]!
  let area = 0
  let perimeter = 0
  for (let index = 0; index < points.length; index++) {
    const a = points[index]!
    const b = points[(index + 1) % points.length]!
    area +=
      (a[0] - originX) * (b[1] - originY) - (a[1] - originY) * (b[0] - originX)
    perimeter += distanceBetween(a, b)
  }
  return {
    area: (Math.abs(area) * scale ** 2) / 2,
    perimeter: perimeter * scale,
  }
}

export function addPoint(mode: Mode, points: Point[], point: Point) {
  return mode === "distance" && points.length === 2
    ? [point]
    : [...points, point]
}
