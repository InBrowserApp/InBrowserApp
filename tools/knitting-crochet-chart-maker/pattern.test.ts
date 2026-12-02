import { expect, it } from "vitest"
import { chartPanels, glyphAttributes, rowLabels } from "./chart-geometry"
import {
  blankPattern,
  editCells,
  examplePattern,
  parsePattern,
  resizePattern,
} from "./pattern"

it("round trips separate, complete knitting and filet crochet example charts", () => {
  for (const mode of ["knitting", "filet"] as const) {
    const sample = examplePattern(mode)
    expect(sample.cells).toHaveLength(sample.width * sample.height)
    expect(sample.cells.some(Boolean)).toBe(true)
    expect(parsePattern(JSON.stringify(sample))).toEqual(sample)
  }
})

it("keeps stitches anchored to the first row and first column when resizing", () => {
  const small = blankPattern("knitting", 4, 4, true)
  const painted = editCells(small, { x: 3, y: 3 }, { x: 3, y: 3 }, 3, false)
  const large = resizePattern(painted, 8, 9)
  expect(large.cells[71]).toBe(3)
  expect(large.inRound).toBe(true)
  expect(resizePattern(large, 4, 4)).toEqual(painted)
  expect(resizePattern(large, 8, 9)).toBe(large)
  expect(editCells(painted, { x: 3, y: 3 }, { x: 3, y: 3 }, 3, false)).toBe(
    painted
  )
  expect(
    editCells(
      blankPattern("filet", 4, 4),
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      1,
      true
    ).cells
  ).toEqual(Array(16).fill(1))
})

it("numbers flat rows on alternating edges and in-round rows on the right", () => {
  const flat = blankPattern("knitting", 5, 4)
  const panel = { x: 0, y: 0, width: 5, height: 4 }
  expect(rowLabels(flat, panel).map(({ row, x }) => [row, x > 0])).toEqual([
    [4, false],
    [3, true],
    [2, false],
    [1, true],
  ])
  expect(
    rowLabels({ ...flat, inRound: true }, panel).every(({ x }) => x > 0)
  ).toBe(true)
})

it("splits charts into pages in the same order a right-handed reader uses", () => {
  expect(chartPanels(blankPattern("knitting", 40, 43))).toEqual([
    { x: 7, y: 3, width: 33, height: 40 },
    { x: 0, y: 3, width: 7, height: 40 },
    { x: 7, y: 0, width: 33, height: 3 },
    { x: 0, y: 0, width: 7, height: 3 },
  ])
  expect(glyphAttributes("knitting", 5).fill).toBe("#778287")
  expect(glyphAttributes("knitting", 3).stroke).toBe("#25303a")
  expect(glyphAttributes("filet", 1).d).toContain("h.72")
})

it.each([
  null,
  {},
  { ...blankPattern("knitting"), version: 2 },
  { ...blankPattern("knitting"), mode: "crochet" },
  { ...blankPattern("knitting"), width: 81 },
  { ...blankPattern("knitting"), height: 3 },
  { ...blankPattern("knitting"), inRound: 1 },
  { ...blankPattern("filet"), inRound: true },
  { ...blankPattern("knitting"), cells: null },
  { ...blankPattern("knitting"), cells: [1] },
  { ...blankPattern("filet"), cells: Array(256).fill(4) },
])("rejects invalid chart projects %#", (data) => {
  expect(() => parsePattern(JSON.stringify(data))).toThrow(
    "Invalid needle chart"
  )
})
