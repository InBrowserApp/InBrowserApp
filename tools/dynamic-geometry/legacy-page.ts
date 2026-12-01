import {
  pointOnCurve,
  resolve,
  type Kind,
  type Point,
  type Shape,
} from "./core/model"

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

export function fitLegacyPage(shapes: Shape[]) {
  let left = Infinity
  let right = -Infinity
  let top = Infinity
  let bottom = -Infinity
  function include({ x, y }: Point) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    left = Math.min(left, x)
    right = Math.max(right, x)
    top = Math.min(top, y)
    bottom = Math.max(bottom, y)
  }
  const resolved = resolve(shapes)
  for (const shape of shapes) {
    if (shape.hidden) continue
    const object = resolved.get(shape.id)
    switch (object?.type) {
      case "point":
      case "measure":
        include(object.position)
        break
      case "annotation": {
        const { x, y } = object.position
        const lines = annotationLines(
          object.parts.map((part) =>
            typeof part === "string"
              ? part
              : { ...part, unit: part.unit || " px²" }
          ),
          "en"
        )
        const longest = Math.max(...lines.map((line) => line.length))
        include({ x, y: y - legacyCaptionSize })
        include({
          x: x + longest * legacyCaptionSize * 0.6,
          y: y + (lines.length - 1) * legacyCaptionSize * 1.35,
        })
        break
      }
      case "line":
        for (const end of object.range)
          if (Number.isFinite(end)) include(pointOnCurve(object, end))
        break
      case "circle":
        include({
          x: object.center.x - object.radius,
          y: object.center.y - object.radius,
        })
        include({
          x: object.center.x + object.radius,
          y: object.center.y + object.radius,
        })
        break
      case "arc":
        for (let i = 0; i <= 16; i++) include(pointOnCurve(object, i / 16))
        break
      case "polygon":
        object.vertices.forEach(include)
        break
    }
  }
  if (left === Infinity) {
    for (const shape of shapes)
      if (shape.kind === "point" && shape.position) include(shape.position)
  }
  if (left === Infinity) return shapes
  const centerX = left / 2 + right / 2
  const centerY = top / 2 + bottom / 2
  const scale = Math.max(35, right / 18 - left / 18, bottom / 10 - top / 10)
  return shapes.map((shape) => {
    const dimensional = shape.kind === "length" || shape.kind === "area"
    if (!shape.position)
      return dimensional ? { ...shape, parameter: scale } : shape
    return {
      ...shape,
      ...(dimensional || shape.kind === "annotation"
        ? { parameter: scale }
        : {}),
      position: {
        x:
          shape.position.x / scale -
          (shape.kind === "translate" ? 0 : centerX / scale),
        y:
          shape.position.y / scale -
          (shape.kind === "translate" ? 0 : centerY / scale),
      },
    }
  })
}
import { annotationLines, legacyCaptionSize } from "./annotations"
