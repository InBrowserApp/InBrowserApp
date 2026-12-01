import { expect, test } from "vitest"
import { compareDrawings } from "./compare"
import type { DrawingPrimitive } from "@workspace/dxf-drawing/reader"

function line(...vertices: [number, number][]): DrawingPrimitive {
  return { type: "POLYLINE", layer: "Profile", color: 7, vertices }
}

test("compares line segments across grouping, direction and ordering", () => {
  const original = {
    primitives: [line([0, 0], [10, 0], [10, 10]), line([0, 0], [10, 0])],
  }
  const revised = {
    primitives: [line([10, 0], [0, 0]), line([15, 10], [15, 0])],
  }
  const output = compareDrawings(original, revised)!

  expect(output.layers).toEqual([{ name: "Profile", added: 1, removed: 1 }])
  expect(output.groups.unchanged.POLYLINE).toBe("M0 0L10 0")
  expect(output.groups.removed.POLYLINE).toBe("M10 0L10 -10")
  expect(output.groups.added.POLYLINE).toBe("M15 -10L15 0")
  expect(output.viewBox).toEqual([-0.75, -10.75, 16.5, 11.5])
})

test("matches equivalent coordinates when both DXFs declare their units", () => {
  const original = {
    primitives: [line([0, 0], [1, 2])],
    millimetersPerUnit: 25.4,
  }
  const revised = {
    primitives: [line([0, 0], [25.4, 50.8])],
    millimetersPerUnit: 1,
  }
  expect(compareDrawings(original, revised)?.layers).toEqual([])
  expect(
    compareDrawings(original, { primitives: original.primitives })?.layers
  ).toEqual([])
})

test("records point and triangle changes with the layer and color", () => {
  const fill: DrawingPrimitive = {
    type: "TRIANGLE",
    layer: "Annotations",
    color: 7,
    vertices: [
      [0, 0],
      [5, 5],
      [3, 4],
    ],
  }
  const dot: DrawingPrimitive = {
    type: "POINT",
    layer: null,
    color: 7,
    vertices: [[10, 5]],
  }
  const original = { primitives: [fill, dot, line([10, 0], [20, 8])] }
  const revised = {
    primitives: [
      { ...fill, vertices: [...fill.vertices].reverse() },
      { ...dot, color: 1 },
    ],
  }
  const output = compareDrawings(original, revised)!

  expect(output.groups.unchanged.TRIANGLE).toBe("M0 0L5 -5L3 -4Z")
  expect(output.groups.removed.POINT).toBe("M10 -5h0")
  expect(output.groups.added.POINT).toBe("M10 -5h0")
  expect(output.layers).toEqual([
    { name: "0", added: 1, removed: 1 },
    { name: "Profile", added: 0, removed: 1 },
  ])
})

test("allows an empty revision and handles drawings with only a point", () => {
  const empty = { primitives: [] }
  const point: DrawingPrimitive = {
    type: "POINT",
    vertices: [[4, 5]],
    layer: "Points",
    color: 7,
  }
  expect(compareDrawings(empty, empty)).toBeUndefined()
  expect(compareDrawings(empty, { primitives: [point] })).toMatchObject({
    viewBox: [3.95, -5.05, 0.1, 0.1],
    layers: [{ name: "Points", added: 1, removed: 0 }],
  })
})

test("matches readback coordinates near adjacent spatial buckets", () => {
  const base = line([0, 0], [100, 0])
  const original = {
    primitives: [base, line([60.00001, 1], [80.00001, 1])],
    millimetersPerUnit: 1,
  }
  const reordered = {
    primitives: [line([60.00000763, 1], [80.00000763, 1]), base],
    millimetersPerUnit: 1,
  }
  expect(compareDrawings(original, reordered)?.layers).toEqual([])
})

test("joins neighboring removed segments so dashes continue along a contour", () => {
  const output = compareDrawings(
    { primitives: [line([0, 0], [10, 0], [10, 10])] },
    { primitives: [] }
  )!
  expect(output.groups.removed.POLYLINE).toBe("M0 0L10 0L10 -10")
  expect(output.layers).toEqual([{ name: "Profile", added: 0, removed: 2 }])
})

test("keeps different contours that share an index cell", () => {
  const first = line([0, 0], [10, 10])
  const second = line([0, 10], [10, 0])
  const output = compareDrawings(
    { primitives: [first, second] },
    { primitives: [first] }
  )!
  expect(output.groups.removed.POLYLINE).toBe("M0 -10L10 0")
  expect(output.layers).toEqual([{ name: "Profile", added: 0, removed: 1 }])
})

test("keeps overlapping triangle fills visible regardless of input winding", () => {
  const fill: DrawingPrimitive = {
    type: "TRIANGLE",
    layer: "FillA",
    color: 7,
    vertices: [
      [0, 0],
      [10, 0],
      [0, 10],
    ],
  }
  const output = compareDrawings(
    { primitives: [] },
    {
      primitives: [
        fill,
        {
          ...fill,
          layer: "FillB",
          vertices: [
            [0, 0],
            [0, 10],
            [10, 0],
          ],
        },
      ],
    }
  )!
  expect(output.groups.added.TRIANGLE).toBe("M0 0L10 0L0 -10ZM0 0L10 0L0 -10Z")
})
