import type { Kind, Shape } from "./core/model"

export const pointKinds = new Set<Kind>([
  "point",
  "onCurve",
  "midpoint",
  "intersection",
  "reflect",
])
export const lineKinds = new Set<Kind>([
  "line",
  "segment",
  "ray",
  "parallel",
  "perpendicular",
  "bisector",
  "angleBisector",
])
export const curveKinds = new Set<Kind>([
  ...lineKinds,
  "circle",
  "circumcircle",
])

export function fitPagePoints(shapes: Shape[]) {
  let left = Infinity
  let right = -Infinity
  let top = Infinity
  let bottom = -Infinity
  for (const { position } of shapes) {
    if (!position) continue
    left = Math.min(left, position.x)
    right = Math.max(right, position.x)
    top = Math.min(top, position.y)
    bottom = Math.max(bottom, position.y)
  }
  if (left === Infinity) return shapes
  const centerX = left / 2 + right / 2
  const centerY = top / 2 + bottom / 2
  const scale = Math.max(35, right / 18 - left / 18, bottom / 10 - top / 10)
  return shapes.map((shape) => {
    if (!shape.position) return shape
    return {
      ...shape,
      position: {
        x: shape.position.x / scale - centerX / scale,
        y: shape.position.y / scale - centerY / scale,
      },
    }
  })
}
