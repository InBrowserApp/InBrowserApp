import type { Geometry, Point } from "./core/model"
import { linearMeasure } from "./measurements"

function transform(
  source: Geometry | undefined,
  position: (point: Point) => Point,
  vector: (point: Point) => Point,
  scale = 1
): Geometry | undefined {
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
      return {
        ...source,
        center: position(source.center),
        radius: source.radius * scale,
      }
    case "polygon":
      return { ...source, vertices: source.vertices.map(position) }
    default:
      return undefined
  }
}

function transformAround(
  source: Geometry | undefined,
  center: Geometry | undefined,
  vector: (point: Point) => Point,
  scale?: number
) {
  if (center?.type !== "point") return
  const origin = center.position
  return transform(
    source,
    (point) => {
      const offset = vector({ x: point.x - origin.x, y: point.y - origin.y })
      return { x: origin.x + offset.x, y: origin.y + offset.y }
    },
    vector,
    scale
  )
}

export function rotatedGeometry(
  source: Geometry | undefined,
  center: Geometry | undefined,
  radians: number
) {
  const cosine = Math.cos(radians)
  const sine = Math.sin(radians)
  return transformAround(source, center, ({ x, y }) => ({
    x: x * cosine - y * sine,
    y: x * sine + y * cosine,
  }))
}

export function translatedGeometry(
  source: Geometry | undefined,
  offset: Point | undefined
) {
  if (!offset) return
  return transform(
    source,
    ({ x, y }) => ({ x: x + offset.x, y: y + offset.y }),
    (vector) => vector
  )
}

export function dilatedGeometry([
  source,
  center,
  numerator,
  denominator,
]: Geometry[]) {
  const top = linearMeasure(numerator)
  const bottom = denominator ? linearMeasure(denominator) : 1
  if (top === undefined || bottom === undefined || bottom === 0) return
  const factor = top / bottom
  if (!Number.isFinite(factor)) return
  return transformAround(
    source,
    center,
    ({ x, y }) => ({ x: x * factor, y: y * factor }),
    Math.abs(factor)
  )
}
