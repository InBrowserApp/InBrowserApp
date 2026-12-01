import type { Kind, Shape } from "./core/model"

const refCounts = {
  point: 0,
  onCurve: 1,
  line: 2,
  segment: 2,
  ray: 2,
  circle: 2,
  circumcircle: 3,
  polygon: 3,
  midpoint: 2,
  intersection: 2,
  parallel: 2,
  perpendicular: 2,
  bisector: 2,
  angleBisector: 3,
  reflect: 2,
  distance: 2,
  angle: 3,
} satisfies Record<Kind, number>

export function readSketch(raw: string): Shape[] {
  const document = JSON.parse(raw)
  if (document?.version !== 1 || !Array.isArray(document.shapes)) throw Error()
  const ids = new Set<number>()
  return document.shapes.map((shape: Shape) => {
    if (
      !shape ||
      !Object.hasOwn(refCounts, shape.kind) ||
      !Number.isSafeInteger(shape.id) ||
      shape.id < 1 ||
      ids.has(shape.id) ||
      !Array.isArray(shape.refs) ||
      !shape.refs.every((id) => ids.has(id)) ||
      (shape.kind === "polygon"
        ? shape.refs.length < 3
        : shape.refs.length !== refCounts[shape.kind]) ||
      (shape.kind === "point" &&
        (!Number.isFinite(shape.position?.x) ||
          !Number.isFinite(shape.position?.y))) ||
      (shape.parameter !== undefined && !Number.isFinite(shape.parameter))
    )
      throw Error()
    ids.add(shape.id)
    return shape
  })
}

export function serializeSketch(shapes: Shape[]) {
  return JSON.stringify({ version: 1, shapes })
}

export function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const example: Shape[] = [
  { id: 1, kind: "point", refs: [], position: { x: -4, y: 2 } },
  { id: 2, kind: "point", refs: [], position: { x: 4, y: 2 } },
  { id: 3, kind: "point", refs: [], position: { x: 1, y: -3 } },
  { id: 4, kind: "polygon", refs: [1, 2, 3] },
  { id: 5, kind: "midpoint", refs: [1, 2] },
  { id: 6, kind: "segment", refs: [3, 5] },
  { id: 7, kind: "angle", refs: [1, 3, 2] },
]
