import { expect, test } from "vitest"
import { fit, paperSize, pointsPerUnit } from "./layout"

const portrait = { width: 300, height: 600 }
const landscape = { width: 600, height: 300 }

test("chooses standard paper dimensions using the displayed page orientation", () => {
  expect(
    paperSize(portrait, { paper: "letter", orientation: "originalOrientation" })
  ).toEqual({ width: 612, height: 792 })
  expect(
    paperSize(landscape, {
      paper: "letter",
      orientation: "originalOrientation",
    })
  ).toEqual({ width: 792, height: 612 })
  expect(
    paperSize(landscape, { paper: "A4", orientation: "portrait" })
  ).toEqual({ width: 210 * pointsPerUnit.mm, height: 297 * pointsPerUnit.mm })
  expect(
    paperSize(portrait, { paper: "legal", orientation: "landscape" })
  ).toEqual({ width: 1008, height: 612 })
})

test("keeps custom dimensions with positive finite measures", () => {
  const size = {
    width: 5.5 * pointsPerUnit.in,
    height: 8.25 * pointsPerUnit.in,
  }
  expect(paperSize(portrait, { paper: "custom", size })).toEqual({
    width: 396,
    height: 594,
  })
  for (const invalid of [
    { width: 0, height: 200 },
    { width: 1, height: -1 },
    { width: Infinity, height: 200 },
    { width: 200, height: Number.NaN },
  ])
    expect(
      paperSize(portrait, { paper: "custom", size: invalid })
    ).toBeUndefined()
})

test("scales proportionally and centers the original within the target box", () => {
  expect(fit(portrait, { width: 600, height: 900 })).toEqual({
    x: 75,
    y: 0,
    width: 450,
    height: 900,
    scale: 1.5,
  })
  expect(fit(landscape, { width: 900, height: 600 })).toEqual({
    x: 0,
    y: 75,
    width: 900,
    height: 450,
    scale: 1.5,
  })
  expect(fit({ width: 300, height: 200 }, { width: 150, height: 100 })).toEqual(
    { x: 0, y: 0, width: 150, height: 100, scale: 0.5 }
  )
})
