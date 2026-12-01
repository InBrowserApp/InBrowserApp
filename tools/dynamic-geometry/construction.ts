import {
  curveParameter,
  isCurve,
  isPath,
  resolve,
  type Geometry,
  type Kind,
  type Point,
  type Shape,
} from "./core/model"

export const requirements = {
  move: [],
  point: [],
  segment: ["point", "point"],
  line: ["point", "point"],
  ray: ["point", "point"],
  circle: ["point", "point"],
  polygon: ["point"],
  midpoint: ["point", "point"],
  intersection: ["curve", "curve"],
  parallel: ["line", "point"],
  perpendicular: ["line", "point"],
  bisector: ["point", "point"],
  angleBisector: ["point", "point", "point"],
  circumcircle: ["point", "point", "point"],
  arc: ["point", "point", "point"],
  length: ["segment"],
  area: ["polygon"],
  reflect: ["line", "point"],
  distance: ["point", "point"],
  angle: ["point", "point", "point"],
  locus: [],
} as const

export type Tool = keyof typeof requirements

export function construct(
  tool: Exclude<Tool, "move" | "locus">,
  shapes: Shape[],
  input: number[],
  position: Point,
  target: number | undefined,
  geometry: Map<number, Geometry>
):
  | { shapes: Shape[]; input: number[]; selected: number | undefined }
  | undefined {
  const hit = target === undefined ? undefined : geometry.get(target)
  const next = [...shapes]
  let id = next.reduce((max, shape) => Math.max(max, shape.id), 0) + 1
  function append(kind: Kind, refs: number[], fields: Partial<Shape> = {}) {
    next.push({ id, kind, refs, ...fields })
    return id++
  }
  if (tool === "point") {
    if (hit?.type === "point") return { shapes, input, selected: target }
    const selected =
      target !== undefined && isPath(hit)
        ? append("onCurve", [target], {
            parameter: curveParameter(hit, position),
          })
        : append("point", [], { position })
    return { shapes: next, input: [], selected }
  }
  const requirement =
    tool === "polygon" ? "point" : requirements[tool][input.length]
  if (
    requirement === "segment" &&
    !(hit?.type === "line" && hit.range.every(Number.isFinite))
  )
    return
  if (requirement === "polygon" && hit?.type !== "polygon") return
  if (requirement === "line" && hit?.type !== "line") return
  if (requirement === "curve" && !isCurve(hit)) return
  if (tool === "polygon" && target === input[0] && input.length >= 3) {
    return { shapes: next, input: [], selected: append(tool, input) }
  }
  if (target !== undefined && input.includes(target)) return
  const reference =
    requirement === "point" && hit?.type !== "point"
      ? target !== undefined && isPath(hit)
        ? append("onCurve", [target], {
            parameter: curveParameter(hit, position),
          })
        : append("point", [], { position })
      : target
  if (reference === undefined) return
  const refs = [...input, reference]
  if (tool === "polygon" || refs.length < requirements[tool].length) {
    return { shapes: next, input: refs, selected: reference }
  }

  if (requirement === "point" && requirements[tool][0] === "line")
    refs.reverse()
  const selected = append(tool, refs)
  if (tool !== "intersection") return { shapes: next, input: [], selected }
  const other =
    hit?.type === "circle" || geometry.get(refs[0]!)?.type === "circle"
      ? append(tool, refs, { parameter: 1 })
      : undefined
  const evaluated = resolve(next)
  return {
    shapes: next,
    input: [],
    selected: evaluated.has(selected)
      ? selected
      : other !== undefined && evaluated.has(other)
        ? other
        : undefined,
  }
}
