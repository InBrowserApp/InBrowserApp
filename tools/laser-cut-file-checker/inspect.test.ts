import { expect, test } from "vitest"
import { inspectDrawing } from "./inspect"
import { openDrawing } from "./read"
import { exampleFile } from "./example"

test("joins separate lines into a closed contour and highlights duplicates in reverse", () => {
  const result = inspectDrawing({
    paths: [
      [
        [0, 0],
        [10, 0],
      ],
      [
        [10, 0],
        [10, 4],
      ],
      [
        [10, 4],
        [0, 4],
      ],
      [
        [0, 4],
        [0, 0],
      ],
      [
        [10, 0],
        [0, 0],
      ],
    ],
    omitted: false,
    millimetersPerUnit: 1,
  })
  expect(result.openEnds).toEqual([])
  expect(result.duplicates).toEqual([
    [
      [10, 0],
      [0, 0],
    ],
  ])
  expect([result.width, result.height, result.length]).toEqual([10, 4, 38])
})

test("marks real gaps and joins nearby endpoints even in different grid cells", () => {
  const result = inspectDrawing({
    paths: [
      [
        [0, 0],
        [2.0004, 0],
      ],
      [
        [2.0011, 0],
        [2, 4],
      ],
      [
        [2, 4],
        [0, 4],
      ],
    ],
    omitted: false,
  })
  expect(result.openEnds).toEqual([
    [0, 0],
    [0, 4],
  ])
  expect(result.duplicates).toEqual([])
})

test("uses the declared units ahead of a unitless fallback", () => {
  const paths = [
    [
      [0, 0],
      [2, 0],
    ],
  ] as const
  expect(inspectDrawing({ paths, omitted: false }, 25.4).width).toBe(50.8)
  expect(
    inspectDrawing({ paths, omitted: false, millimetersPerUnit: 1 }, 25.4).width
  ).toBe(2)
})

test("measures the example SVG with a gap, an extra line, and closed curved cutouts", async () => {
  const drawing = (await openDrawing(exampleFile()))!
  const result = inspectDrawing(drawing)
  expect(result.width).toBeCloseTo(84)
  expect(result.height).toBeCloseTo(50)
  expect(result.openEnds).toHaveLength(2)
  expect(result.duplicates).toHaveLength(1)
  expect(result.length).toBeGreaterThan(400)
})
