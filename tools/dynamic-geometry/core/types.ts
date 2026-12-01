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
  | "calculation"
  | "annotation"

export type AnnotationPart = string | number
export type AnnotationValue = string | { value: number; unit: string }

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
  locked?: boolean
  operation?: "square" | "divide" | "add"
  parts?: AnnotationPart[]
}

export type Line = {
  type: "line"
  start: Point
  vector: Point
  range: [number, number]
}
export type Circle = { type: "circle"; center: Point; radius: number }
export type Curve = Line | Circle
type Graph = { type: "graph"; evaluate: (x: number) => number }
type Arc = {
  type: "arc"
  center: Point
  radius: number
  start: number
  sweep: number
}
export type Path = Curve | Graph | Arc
export type Geometry =
  | Path
  | { type: "locus" }
  | {
      type: "annotation"
      position: Point
      parts: AnnotationValue[]
      fontSize: number
    }
  | { type: "point"; position: Point }
  | { type: "polygon"; vertices: Point[] }
  | { type: "measure"; position: Point; value: number; unit: string }
