import { arcParameter, arcThrough, circleThrough } from "../arcs"
import { compileExpression } from "../expression"
import {
  dilatedGeometry,
  rotatedGeometry,
  translatedGeometry,
} from "../transforms"
import { measure } from "../measurements"

export type Point = { x: number; y: number }
export type Kind =
  | "point"
  | "onCurve"
  | "line"
  | "segment"
  | "ray"
  | "circle"
  | "circumcircle"
  | "arc"
  | "polygon"
  | "midpoint"
  | "intersection"
  | "parallel"
  | "perpendicular"
  | "bisector"
  | "angleBisector"
  | "reflect"
  | "distance"
  | "angle"
  | "graph"
  | "locus"
  | "rotate"
  | "translate"
  | "dilate"
  | "length"
  | "area"
  | "lengthRatio"

export type Shape = {
  id: number
  kind: Kind
  refs: number[]
  position?: Point
  parameter?: number
  expression?: string
  color?: string
  label?: string
  hidden?: boolean
}

type Line = {
  type: "line"
  start: Point
  vector: Point
  range: [number, number]
}
type Circle = { type: "circle"; center: Point; radius: number }
type Curve = Line | Circle
type Graph = { type: "graph"; evaluate: (x: number) => number }
type Arc = {
  type: "arc"
  center: Point
  radius: number
  start: number
  sweep: number
}
type Path = Curve | Graph | Arc
export type Geometry =
  | Path
  | { type: "locus" }
  | { type: "point"; position: Point }
  | { type: "polygon"; vertices: Point[] }
  | { type: "measure"; position: Point; value: number; unit: string }

const epsilon = 1e-8
const add = (a: Point, b: Point) => ({ x: a.x + b.x, y: a.y + b.y })
const subtract = (a: Point, b: Point) => ({ x: a.x - b.x, y: a.y - b.y })
const scale = (a: Point, n: number) => ({ x: a.x * n, y: a.y * n })
const length = (a: Point) => Math.hypot(a.x, a.y)
const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y
const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x
const rotate = (a: Point) => ({ x: -a.y, y: a.x })
const middle = (a: Point, b: Point) => scale(add(a, b), 0.5)
const at = (line: Line, t: number) => add(line.start, scale(line.vector, t))
const inRange = (line: Line, t: number) =>
  t >= line.range[0] - epsilon && t <= line.range[1] + epsilon

function line(
  start: Point,
  vector: Point,
  kind: Kind = "line"
): Line | undefined {
  if (length(vector) < epsilon) return
  return {
    type: "line",
    start,
    vector,
    range: [kind === "line" ? -Infinity : 0, kind === "segment" ? 1 : Infinity],
  }
}

export function pointOnCurve(curve: Path, t: number): Point {
  if (curve.type === "graph") return { x: t, y: -curve.evaluate(t) }
  if (curve.type === "line")
    return at(curve, Math.max(curve.range[0], Math.min(curve.range[1], t)))
  const angle =
    curve.type === "arc"
      ? curve.start + Math.max(0, Math.min(1, t)) * curve.sweep
      : t
  return add(
    curve.center,
    scale({ x: Math.cos(angle), y: Math.sin(angle) }, curve.radius)
  )
}

export function curveParameter(curve: Path, position: Point) {
  if (curve.type === "graph") return position.x
  if (curve.type === "arc") return arcParameter(curve, position)
  if (curve.type === "circle") {
    const delta = subtract(position, curve.center)
    return Math.atan2(delta.y, delta.x)
  }
  const t =
    dot(subtract(position, curve.start), curve.vector) /
    dot(curve.vector, curve.vector)
  return Math.max(curve.range[0], Math.min(curve.range[1], t))
}

function intersections(a: Curve, b: Curve): (Point | undefined)[] {
  if (a.type === "line" && b.type === "line") {
    const determinant = cross(a.vector, b.vector)
    if (Math.abs(determinant) < epsilon) return []
    const delta = subtract(b.start, a.start)
    const t = cross(delta, b.vector) / determinant
    const u = cross(delta, a.vector) / determinant
    return inRange(a, t) && inRange(b, u) ? [at(a, t)] : []
  }
  if (a.type === "circle" && b.type === "circle") {
    const delta = subtract(b.center, a.center)
    const d = length(delta)
    if (d < epsilon) return []
    const along = (a.radius ** 2 - b.radius ** 2 + d ** 2) / (2 * d)
    const heightSquared = a.radius ** 2 - along ** 2
    if (heightSquared < -epsilon) return []
    const axis = scale(delta, 1 / d)
    const base = add(a.center, scale(axis, along))
    if (heightSquared <= epsilon) return [base]
    const offset = scale(rotate(axis), Math.sqrt(heightSquared))
    return [add(base, offset), subtract(base, offset)]
  }
  const axis = a.type === "line" ? a : (b as Line)
  const circle = a.type === "circle" ? a : (b as Circle)
  const vectorSquared = dot(axis.vector, axis.vector)
  const nearest =
    dot(subtract(circle.center, axis.start), axis.vector) / vectorSquared
  const heightSquared =
    circle.radius ** 2 - length(subtract(at(axis, nearest), circle.center)) ** 2
  if (heightSquared < -epsilon) return []
  const offset = Math.sqrt(Math.max(0, heightSquared) / vectorSquared)
  const roots =
    offset < epsilon ? [nearest] : [nearest - offset, nearest + offset]
  return roots.map((t) => (inRange(axis, t) ? at(axis, t) : undefined))
}

export const isCurve = (g: Geometry | undefined): g is Curve =>
  g?.type === "line" || g?.type === "circle"

export const isPath = (g: Geometry | undefined): g is Path =>
  isCurve(g) || g?.type === "graph" || g?.type === "arc"

function evaluate(shape: Shape, refs: Geometry[]): Geometry | undefined {
  const points = refs.flatMap((g) => (g.type === "point" ? [g.position] : []))
  const [a, b, c] = points
  const [first, second] = refs
  const point = (position: Point): Geometry => ({ type: "point", position })
  switch (shape.kind) {
    case "point":
      return shape.position && point(shape.position)
    case "onCurve":
      if (isPath(first)) {
        const position = pointOnCurve(first, shape.parameter ?? 0)
        if (Number.isFinite(position.y)) return point(position)
      }
      return undefined
    case "graph":
      return { type: "graph", evaluate: compileExpression(shape.expression!) }
    case "locus":
      return { type: "locus" }
    case "rotate":
      return rotatedGeometry(first, second, shape.parameter ?? 0)
    case "translate":
      return translatedGeometry(first, shape.position)
    case "dilate":
      return dilatedGeometry(refs)
    case "length":
    case "area":
    case "lengthRatio":
      return measure(shape, refs)
    case "line":
    case "segment":
    case "ray":
      return a && b ? line(a, subtract(b, a), shape.kind) : undefined
    case "circle":
      return a && b
        ? { type: "circle", center: a, radius: length(subtract(b, a)) }
        : undefined
    case "circumcircle": {
      const circle = a && b && c && circleThrough(a, b, c)
      return circle ? { ...circle, type: "circle" } : undefined
    }
    case "arc":
      return a && b && c ? arcThrough(a, b, c) : undefined
    case "midpoint":
      return a && b ? point(middle(a, b)) : undefined
    case "intersection": {
      if (!isCurve(first) || !isCurve(second)) return
      const positions = intersections(first, second)
      const position = positions[shape.parameter ?? 0]
      return position && point(position)
    }
    case "parallel":
    case "perpendicular":
    case "reflect": {
      if (!a || second?.type !== "line") return
      const axis = second.vector
      if (shape.kind === "parallel") return line(a, axis)
      if (shape.kind === "perpendicular") return line(a, rotate(axis))
      const projection = at(
        second,
        dot(subtract(a, second.start), axis) / dot(axis, axis)
      )
      return point(subtract(scale(projection, 2), a))
    }
    case "bisector":
      return a && b ? line(middle(a, b), rotate(subtract(b, a))) : undefined
    case "angleBisector":
    case "angle": {
      if (!a || !b || !c) return
      const u = subtract(a, b)
      const v = subtract(c, b)
      const product = length(u) * length(v)
      if (product < epsilon) return
      if (shape.kind === "angleBisector")
        return line(
          b,
          add(scale(u, 1 / length(u)), scale(v, 1 / length(v))),
          "ray"
        )
      return {
        type: "measure",
        position: b,
        value: (Math.atan2(Math.abs(cross(u, v)), dot(u, v)) * 180) / Math.PI,
        unit: "°",
      }
    }
    case "distance":
      return a && b
        ? {
            type: "measure",
            position: middle(a, b),
            value: length(subtract(a, b)),
            unit: "",
          }
        : undefined
    case "polygon":
      return points.length >= 3
        ? { type: "polygon", vertices: points }
        : undefined
  }
}

export function resolve(shapes: Shape[]) {
  const geometry = new Map<number, Geometry>()
  for (const shape of shapes) {
    const refs =
      shape.kind === "locus" ? [] : shape.refs.map((id) => geometry.get(id))
    if (refs.some((ref) => !ref)) continue
    const result = evaluate(shape, refs as Geometry[])
    if (result) geometry.set(shape.id, result)
  }
  return geometry
}

export function removeShape(shapes: Shape[], id: number) {
  const removed = new Set([id])
  return shapes.filter((shape) => {
    if (!removed.has(shape.id) && !shape.refs.some((ref) => removed.has(ref)))
      return true
    removed.add(shape.id)
    return false
  })
}

export function lineBounds(
  line: Line,
  bounds: { left: number; right: number; top: number; bottom: number }
) {
  const { start, vector } = line
  let [low, high] = line.range
  for (const [min, max, origin, velocity] of [
    [bounds.left, bounds.right, start.x, vector.x],
    [bounds.top, bounds.bottom, start.y, vector.y],
  ] as const) {
    if (velocity === 0) {
      if (origin < min || origin > max) return
    } else {
      const a = (min - origin) / velocity
      const b = (max - origin) / velocity
      low = Math.max(low, Math.min(a, b))
      high = Math.min(high, Math.max(a, b))
    }
  }
  return low <= high ? ([at(line, low), at(line, high)] as const) : undefined
}
