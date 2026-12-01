import type { Geometry, Point } from "./core/model"

export function rotatedGeometry(
  source: Geometry | undefined,
  center: Geometry | undefined,
  radians: number
): Geometry | undefined {
  if (center?.type !== "point") return
  const origin = center.position
  const cosine = Math.cos(radians)
  const sine = Math.sin(radians)
  const vector = ({ x, y }: Point) => ({
    x: x * cosine - y * sine,
    y: x * sine + y * cosine,
  })
  const position = (point: Point) => {
    const offset = vector({ x: point.x - origin.x, y: point.y - origin.y })
    return { x: origin.x + offset.x, y: origin.y + offset.y }
  }
  switch (source?.type) {
    case "point":
      return { type: "point", position: position(source.position) }
    case "line":
      return {
        ...source,
        start: position(source.start),
        vector: vector(source.vector),
      }
    case "circle":
      return { ...source, center: position(source.center) }
    case "polygon":
      return { ...source, vertices: source.vertices.map(position) }
    default:
      return undefined
  }
}
