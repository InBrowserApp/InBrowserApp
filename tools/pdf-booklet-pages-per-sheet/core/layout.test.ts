import { expect, test } from "vitest"
import { fitFrame, pdfPlacement, planPrinting, type Settings } from "./layout"

const booklet = {
  mode: "booklet",
  paper: "letter",
  binding: "leftBinding",
  margin: 0,
} as const
const multiple = {
  mode: "multiple",
  paper: "letter",
  pagesPerSheet: 6,
  orientation: "portrait",
  order: "rightToLeft",
  margin: 6,
} as const

test("uses fold order for complete booklets in either binding direction", () => {
  expect(planPrinting(8, booklet)).toEqual({
    width: 792,
    height: 612,
    frames: [
      { x: 0, y: 0, width: 396, height: 612 },
      { x: 396, y: 0, width: 396, height: 612 },
    ],
    sheets: [
      { front: [8, 1], back: [2, 7] },
      { front: [6, 3], back: [4, 5] },
    ],
  })
  expect(
    planPrinting(8, { ...booklet, binding: "rightBinding" })?.sheets
  ).toEqual([
    { front: [1, 8], back: [7, 2] },
    { front: [3, 6], back: [5, 4] },
  ])
})

test("adds blank positions to the end of an incomplete booklet", () => {
  expect(planPrinting(5, booklet)?.sheets).toEqual([
    { front: [undefined, 1], back: [2, undefined] },
    { front: [undefined, 3], back: [4, 5] },
  ])
  expect(planPrinting(1, booklet)?.sheets).toEqual([
    { front: [undefined, 1], back: [undefined, undefined] },
  ])
})

test("packs sequential layouts in rows and follows physical reading order", () => {
  expect(planPrinting(7, multiple)).toMatchObject({
    width: 612,
    height: 792,
    frames: [
      { x: 6, y: 6, width: 294, height: 252 },
      { x: 312, y: 6, width: 294, height: 252 },
      { x: 6, y: 270, width: 294, height: 252 },
      { x: 312, y: 270, width: 294, height: 252 },
      { x: 6, y: 534, width: 294, height: 252 },
      { x: 312, y: 534, width: 294, height: 252 },
    ],
    sheets: [
      { front: [2, 1, 4, 3, 6, 5] },
      { front: [undefined, 7, undefined, undefined, undefined, undefined] },
    ],
  })
  const settings: Settings = {
    ...multiple,
    pagesPerSheet: 2,
    orientation: "landscape",
    order: "leftToRight",
  }
  expect(planPrinting(3, settings)?.sheets).toEqual([
    { front: [1, 2] },
    { front: [3, undefined] },
  ])
})

test("rejects margins that leave no width or height in a position", () => {
  expect(planPrinting(7, { ...booklet, margin: 198 })).toBeUndefined()
  expect(
    planPrinting(7, { ...multiple, pagesPerSheet: 2, margin: 198 })
  ).toBeUndefined()
})

test("preserves proportions and supports all PDF page rotations", () => {
  const frame = { x: 10, y: 20, width: 150, height: 150 }
  const source = { width: 80, height: 40 }
  expect(fitFrame(frame, source)).toEqual({
    x: 10,
    y: 57.5,
    width: 150,
    height: 75,
  })
  expect(pdfPlacement(frame, source, 0, 300)).toEqual({
    x: 10,
    y: 167.5,
    width: 150,
    height: 75,
    angle: 0,
  })
  expect(pdfPlacement(frame, source, 90, 300)).toEqual({
    x: 47.5,
    y: 280,
    width: 150,
    height: 75,
    angle: -90,
  })
  expect(pdfPlacement(frame, source, 180, 300)).toEqual({
    x: 160,
    y: 242.5,
    width: 150,
    height: 75,
    angle: 180,
  })
  expect(pdfPlacement(frame, source, -90, 300)).toEqual({
    x: 122.5,
    y: 130,
    width: 150,
    height: 75,
    angle: 90,
  })
})
