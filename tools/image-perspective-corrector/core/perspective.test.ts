import { expect, it } from "vitest"
import {
  correctedSize,
  fitSize,
  INITIAL_QUAD,
  moveCorner,
  selectionWindow,
  warpPerspective,
  type Quad,
} from "./perspective"

const full: Quad = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
]

it("clamps points to the photo and keeps the selection convex", () => {
  const toEdge = moveCorner(INITIAL_QUAD, 0, { x: -1, y: 0 })
  expect(toEdge[0]).toEqual({ x: 0, y: 0 })
  expect(moveCorner(toEdge, 0, { x: 1, y: 1 })).toBe(toEdge)
  expect(moveCorner(toEdge, 2, { x: 3, y: 4 })[2]).toEqual({ x: 1, y: 1 })
})

it("estimates dimensions and applies portrait or landscape paper proportions", () => {
  const landscape = { width: 1000, height: 600 }
  const portrait = { width: 600, height: 1000 }
  expect(correctedSize(INITIAL_QUAD, landscape, "auto")).toEqual({
    width: 880,
    height: 528,
  })
  expect(correctedSize(INITIAL_QUAD, landscape, "a4-landscape")).toEqual({
    width: 747,
    height: 528,
  })
  expect(correctedSize(INITIAL_QUAD, portrait, "a4-portrait")).toEqual({
    width: 528,
    height: 747,
  })
  expect(correctedSize(INITIAL_QUAD, portrait, "letter-portrait")).toEqual({
    width: 528,
    height: 683,
  })
  expect(correctedSize(INITIAL_QUAD, portrait, "square")).toEqual({
    width: 528,
    height: 528,
  })
  expect(correctedSize(full, { width: 1, height: 1 }, "auto")).toEqual({
    width: 2,
    height: 2,
  })
  expect(fitSize(landscape, 500)).toEqual({ width: 500, height: 300 })
  expect(fitSize(landscape, 2000)).toEqual(landscape)
})

it("preserves an identity warp and maps a trapezoid projectively", () => {
  const source = {
    width: 3,
    height: 3,
    data: new Uint8ClampedArray(
      [0, 10, 20, 50, 60, 70, 100, 110, 120].flatMap((value) => [
        value,
        value,
        value,
        255,
      ])
    ),
  }
  const size = { width: 3, height: 3 }
  expect(warpPerspective(source, full, size)).toEqual(source)
  const trapezoid: Quad = [
    full[0],
    full[1],
    { x: 0.75, y: 1 },
    { x: 0.25, y: 1 },
  ]
  const result = warpPerspective(source, trapezoid, size)
  expect(Array.from(result.data.filter((_, index) => index % 4 === 0))).toEqual(
    [0, 10, 20, 70, 77, 83, 105, 110, 115]
  )
})

it("interpolates partial alpha without blending hidden RGB into visible colors", () => {
  const row = [255, 0, 0, 0, 20, 150, 240, 255]
  const source = {
    width: 2,
    height: 2,
    data: new Uint8ClampedArray([...row, ...row]),
  }
  const result = warpPerspective(source, full, { width: 3, height: 2 })
  const pixels = [0, 0, 0, 0, 20, 150, 240, 128, 20, 150, 240, 255]
  expect(Array.from(result.data)).toEqual([...pixels, ...pixels])
})

it("lets the chosen paper orientation override a foreshortened image", () => {
  expect(
    correctedSize(INITIAL_QUAD, { width: 1000, height: 600 }, "a4-portrait")
  ).toEqual({ width: 373, height: 528 })
})

it("reads only the pixel window containing the selection and repositions the corners", () => {
  const { area, points } = selectionWindow(INITIAL_QUAD, {
    width: 101,
    height: 101,
  })
  expect(area).toEqual({ x: 6, y: 6, width: 89, height: 89 })
  expect(points).toEqual(full)
  expect(selectionWindow(full, { width: 1, height: 1 })).toEqual({
    area: { x: 0, y: 0, width: 1, height: 1 },
    points: full,
  })
})
