import { expect, test } from "vitest"

import { buildLayout, defaults, toMillimeters, toPoints } from "./layout"
import type { Layout, Settings } from "./layout"

const a0 = { width: toPoints(841), height: toPoints(1189) }

function valid(layout: Layout) {
  if ("error" in layout) throw new Error(layout.error)
  return layout
}

test("tiles mixed originals at their physical size with overlap and calibration", () => {
  const layout = valid(buildLayout([a0, { width: 100, height: 120 }], defaults))
  expect(layout.grids).toEqual([
    { columns: 5, rows: 5, sheets: 25 },
    { columns: 1, rows: 1, sheets: 1 },
  ])
  expect(layout.total).toBe(27)
  expect(toMillimeters(layout.sheet.width)).toBeCloseTo(210)
  expect(toMillimeters(layout.sheet.height)).toBeCloseTo(297)
  expect(toMillimeters(layout.sheet.inset)).toBeCloseTo(10)
  expect(
    toMillimeters(layout.sheet.content.width - layout.sheet.step.width)
  ).toBeCloseTo(10)
})

test("uses landscape presets and exact custom dimensions, including exact seams", () => {
  const landscape = valid(
    buildLayout([a0], { ...defaults, orientation: "landscape" })
  )
  expect(toMillimeters(landscape.sheet.width)).toBeCloseTo(297)
  expect(toMillimeters(landscape.sheet.height)).toBeCloseTo(210)
  const layout = valid(
    buildLayout([{ width: toPoints(245), height: toPoints(154.4) }], {
      ...defaults,
      paper: "custom",
      orientation: "landscape",
      width: "125",
      height: "154.4",
      margin: "0",
      overlap: "5",
      marks: false,
      labels: false,
      calibration: false,
    })
  )
  expect(layout.grids).toEqual([{ columns: 2, rows: 1, sheets: 2 }])
  expect(layout.total).toBe(2)
  expect(toMillimeters(layout.sheet.height)).toBeCloseTo(154.4)

  const marksOnly = valid(buildLayout([a0], { ...defaults, labels: false }))
  expect(toMillimeters(marksOnly.sheet.inset)).toBeCloseTo(8)
})

test.each<Partial<Settings>>([
  { paper: "custom", width: "Infinity" },
  { paper: "custom", width: "", height: "100" },
  { paper: "custom", width: "5100" },
  { paper: "custom", height: "5100" },
  { margin: "" },
  { overlap: "" },
  { margin: "-1" },
  { margin: "250" },
  { overlap: "-1" },
  { overlap: "190" },
])("rejects impossible paper or margin settings (%j)", (settings) => {
  expect(buildLayout([a0], { ...defaults, ...settings })).toEqual({
    error: "invalidSettings",
  })
})

test("reports very large layouts before allocating sheets", () => {
  expect(
    buildLayout([a0], {
      ...defaults,
      paper: "custom",
      width: "5",
      height: "5",
      margin: "0",
      overlap: "0",
      marks: false,
      labels: false,
    })
  ).toEqual({ error: "tooManySheets" })
})

test("supports the full size range of a standard PDF page", () => {
  const layout = valid(
    buildLayout([a0], {
      ...defaults,
      paper: "custom",
      width: "5080",
      height: "5080",
    })
  )
  expect(layout.sheet.width).toBe(14400)
  expect(layout.grids[0]?.sheets).toBe(1)
})
