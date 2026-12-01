import type { Point } from "@workspace/ui/lib/planar-measurement"

export function snapPoint(
  point: Point,
  vertices: Float64Array,
  radius: number
): Point {
  const [pointX, pointY] = point
  let best = radius ** 2
  let nearest = -1
  for (let index = 0; index < vertices.length; index += 2) {
    const x = vertices[index]!
    const y = vertices[index + 1]!
    const squared = (x - pointX) ** 2 + (y - pointY) ** 2
    if (squared < best) {
      best = squared
      nearest = index
    }
  }
  return nearest === -1 ? point : [vertices[nearest]!, vertices[nearest + 1]!]
}
