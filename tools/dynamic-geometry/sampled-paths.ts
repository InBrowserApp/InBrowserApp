import {
  curveParameter,
  isPath,
  lineBounds,
  pointOnCurve,
  resolve,
  type Geometry,
  type Point,
  type Shape,
} from "./core/model"

type Bounds = { left: number; right: number; top: number; bottom: number }

export function pathDomain(
  path: Geometry | undefined,
  bounds: Bounds
): [number, number] | undefined {
  if (!isPath(path)) return
  if (path.type === "circle") return [0, 2 * Math.PI]
  if (path.type === "graph") return [bounds.left, bounds.right]
  if (path.type === "arc") return [0, 1]
  if (path.range.every(Number.isFinite)) return path.range
  const ends = lineBounds(path, bounds)
  if (!ends) return
  return [curveParameter(path, ends[0]), curveParameter(path, ends[1])]
}

export function dependencyShapes(
  shapes: Shape[],
  outputs: number[],
  stopAt?: number
) {
  const included = new Set(outputs)
  return [...shapes]
    .reverse()
    .filter((shape) => {
      if (!included.has(shape.id)) return false
      if (shape.id !== stopAt)
        for (const parent of shape.refs) included.add(parent)
      return true
    })
    .reverse()
}

export function makeLocus(
  shapes: Shape[],
  driver: number,
  output: number
): Shape | undefined {
  const input = shapes.find((shape) => shape.id === driver)
  if (input?.kind !== "onCurve" || driver === output) return
  const dependencies = dependencyShapes(shapes, [output])
  if (!dependencies.includes(input)) return
  return { id: nextShapeId(shapes), kind: "locus", refs: [driver, output] }
}

export function nextShapeId(shapes: Shape[]) {
  return shapes.reduce((max, shape) => Math.max(max, shape.id), 0) + 1
}

export function samplePath(
  shape: Shape,
  shapes: Shape[],
  geometry: Map<number, Geometry>,
  bounds: Bounds
): (Point | undefined)[] {
  const graph = geometry.get(shape.id)
  if (graph?.type === "graph") {
    return sample([bounds.left, bounds.right], 600, (x) =>
      pointOnCurve(graph, x)
    )
  }
  const driver = shapes.find((item) => item.id === shape.refs[0])
  if (!driver) return []
  const domain = pathDomain(geometry.get(driver.refs[0]!), bounds)
  if (!domain) return []
  const output = shape.refs[1]!
  const dependencies = dependencyShapes(shapes, [output], driver.id)
  // Resolve only the construction's ancestors, using the same solver as the editor.
  const path = geometry.get(driver.refs[0]!)
  if (!isPath(path)) return []
  const index = dependencies.indexOf(driver)
  return sample(domain, 220, (parameter) => {
    const position = pointOnCurve(path, parameter)
    if (!Number.isFinite(position.y)) return undefined
    const frame = [...dependencies]
    frame[index] = { id: driver.id, kind: "point", refs: [], position }
    const result = resolve(frame).get(output)
    return result?.type === "point" ? result.position : undefined
  })
}

function sample(
  domain: [number, number],
  steps: number,
  evaluate: (value: number) => Point | undefined
) {
  const [start, end] = domain
  return Array.from({ length: steps + 1 }, (_, step) =>
    evaluate(start + ((end - start) * step) / steps)
  )
}

export function svgPath(
  points: (Point | undefined)[],
  width: number,
  height: number
) {
  let previous: Point | undefined
  let result = ""
  for (const point of points) {
    if (
      !point ||
      !Number.isFinite(point.x) ||
      !Number.isFinite(point.y) ||
      point.x < -width * 2 ||
      point.x > width * 3 ||
      point.y < -height * 2 ||
      point.y > height * 3
    ) {
      previous = undefined
      continue
    }
    const connected =
      previous &&
      Math.hypot(point.x - previous.x, point.y - previous.y) < height * 0.85
    result += `${connected ? "L" : "M"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`
    previous = point
  }
  return result
}
