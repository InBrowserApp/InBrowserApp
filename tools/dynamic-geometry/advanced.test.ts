import { describe, expect, it } from "vitest"
import { curveParameter, resolve, type Shape } from "./core/model"
import { applyCustomTool, captureTool } from "./custom-tools"
import { example, newSketch, readSketch, serializeSketch } from "./document"
import { compileExpression } from "./expression"
import { readJavaSketch } from "./java-sketch"
import { makeLocus, pathDomain, samplePath, svgPath } from "./sampled-paths"

const graph: Shape = { id: 1, kind: "graph", refs: [], expression: "x^2" }
const onGraph: Shape = { id: 2, kind: "onCurve", refs: [1], parameter: 2 }
const bounds = { left: -5, right: 5, top: -5, bottom: 5 }

describe("mathematical plots and loci", () => {
  it("handles signs, scientific notation, implicit products and right-associative powers", () => {
    expect(compileExpression("y = -x^2 + 2x + 1e-2")(3)).toBeCloseTo(-2.99)
    expect(compileExpression("2^3^2")(0)).toBe(512)
    expect(compileExpression("2^-2")(0)).toBe(0.25)
    expect(compileExpression("sin(π/2) + ln(e)")(0)).toBeCloseTo(2)
  })

  it.each(["", "x +", "(x", "window.alert(1)", "sqrt x", "x)", "x;2"])(
    "rejects invalid formula %s",
    (formula) => {
      expect(() => compileExpression(formula)).toThrow("Invalid expression")
    }
  )

  it("evaluates a point on a graph using mathematical y while the canvas y axis points down", () => {
    const resolved = resolve([graph, onGraph])
    expect(resolved.get(2)).toEqual({
      type: "point",
      position: { x: 2, y: -4 },
    })
    const path = resolved.get(1)
    if (path?.type !== "graph") throw Error()
    expect(curveParameter(path, { x: 4, y: 7 })).toBe(4)
    expect(pathDomain(path, bounds)).toEqual([-5, 5])
    expect(
      resolve([
        { ...graph, expression: "sqrt(x)" },
        { ...onGraph, parameter: -1 },
      ]).has(2)
    ).toBe(false)
  })

  it("keeps a locus when the driver's current position cannot be evaluated", () => {
    const driver = { ...onGraph, parameter: -1 }
    const shapes: Shape[] = [
      { ...graph, expression: "sqrt(x)" },
      driver,
      { id: 3, kind: "point", refs: [], position: { x: 0, y: 0 } },
      { id: 4, kind: "midpoint", refs: [2, 3] },
    ]
    expect(makeLocus(shapes, 2, 3)).toBeUndefined()
    const locus = makeLocus(shapes, 2, 4)!
    shapes.push(locus)
    const geometry = resolve(shapes)
    expect(geometry.get(locus.id)).toEqual({ type: "locus" })
    const samples = samplePath(locus, shapes, geometry, bounds)
    expect(samples[0]).toBeUndefined()
    expect(samples.at(-1)).toEqual({ x: 2.5, y: -Math.sqrt(5) / 2 })
  })

  it("creates a new SVG subpath at undefined coordinates and discontinuities", () => {
    expect(
      svgPath(
        [{ x: 0, y: 0 }, undefined, { x: 2, y: 2 }, { x: 3, y: 300 }],
        800,
        100
      )
    ).toBe("M0.00 0.00M2.00 2.00M3.00 300.00")
  })
})

describe("workbooks and reusable constructions", () => {
  it("opens v1 sketches and preserves pages, colors, and custom tools in v2", () => {
    const document = readSketch(JSON.stringify({ version: 1, shapes: example }))
    expect(document).toEqual(newSketch(example))
    const custom = captureTool(example, [5, 6], "Median")!
    const withPages = {
      ...document,
      active: 1,
      tools: [custom],
      pages: [
        ...document.pages,
        {
          name: "Functions",
          shapes: [{ ...graph, color: "#e11d48" }, onGraph],
        },
      ],
    }
    expect(readSketch(serializeSketch(withPages))).toEqual(withPages)
    expect(() =>
      readSketch(serializeSketch({ ...withPages, active: 2 }))
    ).toThrow("Invalid sketch document")
    const malformed = { ...custom, inputs: [1, 1, 1] }
    expect(() =>
      readSketch(serializeSketch({ ...withPages, tools: [malformed] }))
    ).toThrow("Invalid sketch document")
  })

  it("remaps dependencies onto existing points for each application", () => {
    const custom = captureTool(example, [5, 6], "Median")!
    const points = example
      .slice(0, 3)
      .map((point) => ({ ...point, id: point.id + 10 }))
    const instance = applyCustomTool(points, custom, [11, 12, 13])
    expect(instance.shapes.slice(3)).toEqual([
      { id: 14, kind: "midpoint", refs: [11, 12] },
      { id: 15, kind: "segment", refs: [13, 14] },
    ])
    expect(instance.selected).toBe(15)
  })

  it("reads several JavaSketchpad applets as pages and preserves object numbering when unsupported objects are skipped", () => {
    const source = `<applet><param name="Construction" value="{First point} Point(10,20); Unknown('caption; here'); Point(80,20); Segment(1,3); Midpoint(4);"><script>throw 'not executed'</script></applet>
    <object><param name="construction" value="Point(0,0); Point(1,1); Circle(1,2);"></object>`
    const imported = readJavaSketch(source)
    expect(imported.skipped).toBe(1)
    expect(
      imported.pages.map((page) => page.shapes.map((shape) => shape.kind))
    ).toEqual([
      ["point", "point", "segment", "midpoint"],
      ["point", "point", "circle"],
    ])
    const midpoint = resolve(imported.pages[0]!.shapes).get(5)
    expect(midpoint?.type).toBe("point")
    if (midpoint?.type !== "point") throw Error()
    expect(midpoint.position.x).toBeCloseTo(0)
    expect(midpoint.position.y).toBeCloseTo(0)
    expect(() => readJavaSketch("<p>no sketch</p>")).toThrow(
      "No supported JavaSketchpad constructions"
    )
  })
})

it("updates rotated legacy geometry when the source moves", () => {
  const original: Shape = {
    id: 1,
    kind: "point",
    refs: [],
    position: { x: 2, y: 0 },
  }
  const shapes: Shape[] = [
    original,
    { id: 2, kind: "point", refs: [], position: { x: 0, y: 0 } },
    { id: 3, kind: "rotate", refs: [1, 2] },
    { id: 4, kind: "circle", refs: [1, 2] },
    { id: 5, kind: "rotate", refs: [4, 2], parameter: Math.PI / 2 },
    { id: 6, kind: "polygon", refs: [1, 2, 3] },
    { id: 7, kind: "rotate", refs: [6, 2], parameter: Math.PI / 2 },
  ]
  expect(resolve(shapes).get(3)).toEqual({
    type: "point",
    position: original.position,
  })
  const moved = resolve(
    shapes.map((shape) =>
      shape.id === 1 ? { ...shape, position: { x: 3, y: 0 } } : shape
    )
  )
  const circle = moved.get(5)
  const polygon = moved.get(7)
  if (circle?.type !== "circle" || polygon?.type !== "polygon") throw Error()
  expect(circle.center.y).toBeCloseTo(3)
  expect(polygon.vertices[0]?.y).toBeCloseTo(3)
})

it("measures a polygon and a segment and updates a dilation driven by a length ratio", () => {
  const shapes: Shape[] = [
    { id: 1, kind: "point", refs: [], position: { x: 0, y: 0 } },
    { id: 2, kind: "point", refs: [], position: { x: 2, y: 0 } },
    { id: 3, kind: "point", refs: [], position: { x: 0, y: 4 } },
    { id: 4, kind: "segment", refs: [1, 2] },
    { id: 5, kind: "segment", refs: [1, 3] },
    { id: 6, kind: "polygon", refs: [1, 2, 3] },
    { id: 7, kind: "lengthRatio", refs: [5, 4] },
    { id: 8, kind: "dilate", refs: [6, 1, 7] },
    { id: 9, kind: "area", refs: [8] },
    { id: 10, kind: "length", refs: [4] },
    { id: 11, kind: "translate", refs: [2], position: { x: -1, y: 3 } },
  ]
  const result = resolve(shapes)
  expect(result.get(7)).toMatchObject({ value: 2 })
  expect(result.get(9)).toMatchObject({ value: 16 })
  expect(result.get(10)).toMatchObject({ value: 2 })
  expect(result.get(11)).toMatchObject({ position: { x: 1, y: 3 } })
  shapes[2] = { ...shapes[2]!, position: { x: 0, y: 2 } }
  expect(resolve(shapes).get(9)).toMatchObject({ value: 2 })
  const pair: Shape = { id: 12, kind: "dilate", refs: [6, 1, 5, 4] }
  expect(resolve([...shapes, pair]).get(12)).toEqual(resolve(shapes).get(8))
})

it("builds an arc through the middle vertex and keeps a constrained point on it", () => {
  const shapes: Shape[] = [
    { id: 1, kind: "point", refs: [], position: { x: 1, y: 0 } },
    { id: 2, kind: "point", refs: [], position: { x: 0, y: -1 } },
    { id: 3, kind: "point", refs: [], position: { x: -1, y: 0 } },
    { id: 4, kind: "arc", refs: [1, 2, 3] },
    { id: 5, kind: "onCurve", refs: [4], parameter: 0.5 },
  ]
  const result = resolve(shapes)
  const arc = result.get(4)
  if (arc?.type !== "arc") throw Error()
  expect(arc.sweep).toBeCloseTo(-Math.PI)
  expect(pathDomain(arc, bounds)).toEqual([0, 1])
  const constrained = result.get(5)
  if (constrained?.type !== "point") throw Error()
  expect(constrained.position.y).toBeCloseTo(-1)
  expect(curveParameter(arc, { x: 0, y: -2 })).toBeCloseTo(0.5)
  expect(curveParameter(arc, { x: -1, y: 1 })).toBe(1)
  expect(curveParameter(arc, { x: 1, y: 1 })).toBe(0)
  expect(
    resolve([...shapes, { id: 6, kind: "arc", refs: [1, 2, 4] }]).has(6)
  ).toBe(false)
})

it("reopens a caption with live calculations and clears values when the divisor is undefined", () => {
  const origin: Shape = {
    id: 1,
    kind: "point",
    refs: [],
    position: { x: 0, y: 0 },
  }
  const end: Shape = { ...origin, id: 2, position: { x: 2, y: 0 } }
  const shapes: Shape[] = [
    origin,
    end,
    { id: 3, kind: "distance", refs: [1, 2] },
    { id: 4, kind: "calculation", refs: [3], operation: "square" },
    { id: 5, kind: "calculation", refs: [4, 3], operation: "add" },
    { id: 6, kind: "calculation", refs: [5, 3], operation: "divide" },
    {
      id: 7,
      kind: "annotation",
      refs: [6],
      position: { x: 1, y: 1 },
      parts: ["Sum ÷ length = ", 0],
    },
  ]
  const loaded = readSketch(serializeSketch(newSketch(shapes))).pages[0]!.shapes
  expect(resolve(loaded).get(7)).toMatchObject({
    parts: ["Sum ÷ length = ", { value: 3, unit: "" }],
  })
  loaded[1] = { ...end, position: { x: 3, y: 0 } }
  expect(resolve(loaded).get(7)).toMatchObject({
    parts: ["Sum ÷ length = ", { value: 4, unit: "" }],
  })
  loaded[1] = { ...end, position: origin.position }
  expect(resolve(loaded).get(7)).toMatchObject({
    parts: ["Sum ÷ length = ", "—"],
  })
})
