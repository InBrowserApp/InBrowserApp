import { expect, it } from "vitest"
import { parseMeasurements } from "./data"
import { defaultFrame, graphLayout } from "./graph"
import type { ErrorType, Mode, XSpacing } from "./data"

function parse(
  source: string,
  options: Partial<{
    mode: Mode
    header: boolean
    spacing: XSpacing
    errorType: ErrorType
    lang: string
  }> = {}
) {
  return parseMeasurements(source, {
    mode: "replicates",
    header: true,
    errorType: "sd",
    spacing: "categories",
    lang: "en",
    ...options,
  })
}

it("groups repeats and computes the sample SD and SEM", () => {
  const source = "Group,Reading\nA,8\nB,3\nA,10\nA,12"
  const sd = parse(source)
  const sem = parse(source, { errorType: "sem" })
  if (!("points" in sd && "points" in sem)) throw new Error("Expected points")
  expect(sd.points[0]?.y).toBeCloseTo(10)
  expect(sd.points[0]?.error?.lower).toBeCloseTo(2)
  expect(sem.points[0]?.error?.upper).toBeCloseTo(2 / Math.sqrt(3))
  expect(sd.points[1]).toEqual({ x: "B", y: 3, error: null })
})

it("supports symmetric, asymmetric and zero error distances around a negative center", () => {
  const result = parse("A,-10,2\n\nB,10,1,3\nC,4,0", {
    mode: "summary",
    header: false,
  })
  expect(result).toEqual({
    points: [
      { x: "A", y: -10, error: { lower: 2, upper: 2 } },
      { x: "B", y: 10, error: { lower: 1, upper: 3 } },
      { x: "C", y: 4, error: { lower: 0, upper: 0 } },
    ],
  })
})

it("reads localized TSV measurements and groups equivalent numeric X values", () => {
  const result = parse("Zeit\tMessung\n1,0\t0,9\n1\t1,1", {
    lang: "de",
    spacing: "numeric",
  })
  if (!("points" in result)) throw new Error("Expected points")
  expect(result.points).toHaveLength(1)
  expect(result.points[0]).toMatchObject({ x: 1, y: 1 })
  expect(result.points[0]?.error?.lower).toBeCloseTo(Math.sqrt(0.02))
})

it("keeps row-specific diagnostics for invalid CSV, shapes and values", () => {
  expect(parse("")).toEqual({ points: [] })
  expect(parse('Group,Value\n"broken,2')).toMatchObject({
    issue: { kind: "badCsv", row: 2 },
  })
  expect(parse("Group,Value\nA,4,3")).toEqual({
    issue: { kind: "badColumns", row: 2 },
  })
  expect(parse("Group,Value\nA,NaN")).toEqual({
    issue: { kind: "badRow", row: 2 },
  })
  expect(parse("Group,Mean,Error\nA,4,-2", { mode: "summary" })).toEqual({
    issue: { kind: "badRow", row: 2 },
  })
  expect(
    parse("Group,Mean,Error\nA,1.7e308,1e308", { mode: "summary" })
  ).toEqual({ issue: { kind: "badRow", row: 2 } })
  expect(parse("Group,Value\nA,4", { spacing: "numeric" })).toEqual({
    issue: { kind: "badNumericX", row: 2 },
  })
})

it("keeps numeric X spacing proportional and includes asymmetric caps in the Y domain", () => {
  const result = parse("0,10,1,3\n1,9,1\n4,7,2", {
    mode: "summary",
    header: false,
    spacing: "numeric",
  })
  if (!("points" in result)) throw new Error("Expected points")
  const layout = graphLayout(result.points, "numeric")
  const [a, b, c] = layout.marks
  expect((c!.cx - b!.cx) / (b!.cx - a!.cx)).toBeCloseTo(3)
  expect((a!.cy - a!.high!) / (a!.low! - a!.cy)).toBeCloseTo(3)
  expect(a!.high).toBeGreaterThanOrEqual(defaultFrame.top)
  expect(c!.low).toBeLessThanOrEqual(defaultFrame.bottom)
})

it("draws a constant or all-zero dataset with finite positions", () => {
  const result = parse("A,0\nA,0\nB,0", { header: false })
  if (!("points" in result)) throw new Error("Expected points")
  const layout = graphLayout(result.points, "categories")
  expect(
    layout.marks.every(
      ({ cx, cy }) => Number.isFinite(cx) && Number.isFinite(cy)
    )
  ).toBe(true)
  expect(layout.marks[0]!.low).toBe(layout.marks[0]!.high)
  expect(layout.marks[1]!.low).toBe(null)
})

it("reads a semicolon-delimited decimal-comma table without headers", () => {
  const result = parse("0;1,2;0,1\n10;2,4;0,2", {
    mode: "summary",
    header: false,
    lang: "de",
    spacing: "numeric",
  })
  expect(result).toEqual({
    points: [
      { x: 0, y: 1.2, error: { lower: 0.1, upper: 0.1 } },
      { x: 10, y: 2.4, error: { lower: 0.2, upper: 0.2 } },
    ],
  })
})

it("retains variation close to a large measurement baseline", () => {
  const result = parse("Group,Measurement\nA,1e20\nA,1.0000000000000002e20")
  if (!("points" in result)) throw new Error("Expected points")
  const difference = 1.0000000000000002e20 - 1e20
  expect(result.points[0]?.error?.lower).toBeCloseTo(
    difference / Math.sqrt(2),
    10
  )
})

it("preserves every category tick in both the plot and export geometry", () => {
  const points = Array.from({ length: 12 }, (_, i) => ({
    x: `Group ${i + 1}`,
    y: i,
    error: { lower: 1, upper: 1 },
  }))
  const plot = graphLayout(points, "categories")
  expect(plot.xTicks.map(({ value }) => value)).toEqual(
    points.map(({ x }) => x)
  )
  expect(plot.width).toBeGreaterThan(740)
  expect(plot.marks.at(-1)!.cx).toBeLessThan(plot.frame.right)
})
