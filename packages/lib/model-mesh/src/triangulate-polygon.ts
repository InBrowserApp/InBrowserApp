import { ShapeUtils, Vector2, Vector3 } from "three"

export function triangulatePolygon(points: Vector3[]) {
  const origin = points[0]!
  const normal = new Vector3()
  const edge = new Vector3()
  const next = new Vector3()
  for (let i = 1; i < points.length - 1; i++) {
    edge.subVectors(points[i]!, origin)
    next.subVectors(points[i + 1]!, origin)
    normal.add(edge.cross(next))
  }
  const nx = Math.abs(normal.x)
  const ny = Math.abs(normal.y)
  const nz = Math.abs(normal.z)
  const projected = points.map(({ x, y, z }) => {
    if (nx >= ny && nx >= nz) return new Vector2(y, z)
    if (ny >= nz) return new Vector2(x, z)
    return new Vector2(x, y)
  })
  const clockwise = ShapeUtils.isClockWise(projected)
  const faces = ShapeUtils.triangulateShape(projected, [])
  return faces.map(([a, b, c]) => {
    const triangle = [a!, b!, c!]
    if (
      ShapeUtils.isClockWise(triangle.map((i) => projected[i]!)) !== clockwise
    ) {
      triangle.reverse()
    }
    return triangle
  })
}
