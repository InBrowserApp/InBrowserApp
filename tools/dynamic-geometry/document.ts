import type { Kind, Shape } from "./core/model"
import type { CustomTool } from "./custom-tools"
import { compileExpression } from "./expression"

export type Page = { name: string; shapes: Shape[] }
export type Sketch = { pages: Page[]; active: number; tools: CustomTool[] }

export function newSketch(shapes: Shape[] = []): Sketch {
  return { pages: [{ name: "", shapes }], active: 0, tools: [] }
}

const refCounts = {
  point: 0,
  onCurve: 1,
  line: 2,
  segment: 2,
  ray: 2,
  circle: 2,
  circumcircle: 3,
  arc: 3,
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
  graph: 0,
  locus: 2,
  rotate: 2,
  translate: 1,
  dilate: 3,
  length: 1,
  area: 1,
  lengthRatio: 2,
  calculation: 2,
  annotation: 0,
} satisfies Record<Kind, number>

function validKindData(shape: Shape) {
  if (shape.kind === "polygon") return shape.refs.length >= 3
  if (shape.kind === "dilate")
    return shape.refs.length === 3 || shape.refs.length === 4
  if (shape.kind === "calculation") {
    if (shape.operation === "square") return shape.refs.length === 1
    return (
      (shape.operation === "divide" || shape.operation === "add") &&
      shape.refs.length === 2
    )
  }
  if (shape.kind === "annotation") {
    return (
      Array.isArray(shape.parts) &&
      (shape.parameter === undefined || shape.parameter >= 1) &&
      shape.parts.every(
        (part) =>
          typeof part === "string" ||
          (Number.isInteger(part) && part >= 0 && part < shape.refs.length)
      )
    )
  }
  return shape.refs.length === refCounts[shape.kind]
}

function readShapes(value: unknown): Shape[] {
  if (!Array.isArray(value)) throw new Error("Invalid sketch document")
  const ids = new Set<number>()
  return value.map((shape: Shape) => {
    if (
      !shape ||
      !Object.hasOwn(refCounts, shape.kind) ||
      !Number.isSafeInteger(shape.id) ||
      shape.id < 1 ||
      ids.has(shape.id) ||
      !Array.isArray(shape.refs) ||
      !shape.refs.every((id) => ids.has(id)) ||
      !validKindData(shape) ||
      ((shape.kind === "point" ||
        shape.kind === "translate" ||
        shape.kind === "annotation" ||
        shape.position !== undefined) &&
        (!Number.isFinite(shape.position?.x) ||
          !Number.isFinite(shape.position?.y))) ||
      (shape.parameter !== undefined && !Number.isFinite(shape.parameter)) ||
      (shape.label !== undefined && typeof shape.label !== "string") ||
      (shape.locked !== undefined && typeof shape.locked !== "boolean") ||
      (shape.hidden !== undefined && typeof shape.hidden !== "boolean") ||
      (shape.color !== undefined && !/^#[0-9a-f]{6}$/i.test(shape.color)) ||
      (shape.kind === "graph" && typeof shape.expression !== "string")
    )
      throw new Error("Invalid sketch document")
    if (shape.kind === "graph") compileExpression(shape.expression!)
    ids.add(shape.id)
    return shape
  })
}

export function readSketch(raw: string): Sketch {
  const document = JSON.parse(raw)
  if (document?.version === 1) return newSketch(readShapes(document.shapes))
  if (
    document?.version !== 2 ||
    !Array.isArray(document.pages) ||
    !Number.isInteger(document.active) ||
    document.active < 0 ||
    document.active >= document.pages.length ||
    !Array.isArray(document.tools)
  )
    throw new Error("Invalid sketch document")
  const pages = document.pages.map((page: Page) => {
    if (typeof page?.name !== "string")
      throw new Error("Invalid sketch document")
    return { name: page.name, shapes: readShapes(page.shapes) }
  })
  const tools = document.tools.map((tool: CustomTool) => {
    if (
      typeof tool?.name !== "string" ||
      !tool.name.trim() ||
      !Array.isArray(tool.inputs) ||
      !Array.isArray(tool.outputs)
    )
      throw new Error("Invalid sketch document")
    const shapes = readShapes(tool.shapes)
    const free = shapes
      .filter((shape) => shape.kind === "point")
      .map((shape) => shape.id)
    const ids = new Set(shapes.map((shape) => shape.id))
    if (
      !free.length ||
      free.length !== tool.inputs.length ||
      new Set(tool.inputs).size !== free.length ||
      !tool.inputs.every((id) => free.includes(id)) ||
      !tool.outputs.length ||
      !tool.outputs.every((id) => ids.has(id))
    )
      throw new Error("Invalid sketch document")
    return { ...tool, shapes }
  })
  return { pages, tools, active: document.active }
}

export function serializeSketch(sketch: Sketch) {
  return JSON.stringify({ version: 2, ...sketch })
}

export function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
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
