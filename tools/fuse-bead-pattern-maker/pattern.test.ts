import { expect, it } from "vitest"
import { quantize } from "./import-image"
import {
  blankPattern,
  colorName,
  editCells,
  examplePattern,
  parsePattern,
  resizePattern,
  usedColors,
} from "./pattern"

it("fits an example to 29 × 29 pegs and tallies the bead colors", () => {
  const pattern = examplePattern()
  expect(pattern.cells).toHaveLength(841)
  expect(usedColors(pattern).map(({ color }) => colorName(color))).toEqual([
    "Hama 01",
    "Hama 18",
    "Hama 04",
    "Hama 03",
    "Hama 31",
  ])
  expect(
    usedColors(pattern).reduce((total, { count }) => total + count, 0)
  ).toBe(pattern.cells.filter(Boolean).length)
  expect(parsePattern(JSON.stringify(pattern))).toEqual(pattern)
})

it("retains the original beads when adding boards and changes the correct cells on a drag", () => {
  const pattern = blankPattern()
  const edited = editCells(
    pattern,
    { x: 27, y: 28 },
    { x: 28, y: 28 },
    5,
    false
  )
  const resized = resizePattern(edited, 2, 3)
  expect(resized.cells).toHaveLength(5046)
  expect(resized.cells.slice(28 * 58 + 27, 28 * 58 + 30)).toEqual([5, 5, 0])
  expect(resizePattern(resized, 1, 1).cells).toEqual(edited.cells)
  expect(resizePattern(resized, 2, 3)).toBe(resized)
  expect(editCells(edited, { x: 28, y: 28 }, { x: 28, y: 28 }, 5, false)).toBe(
    edited
  )
  const filled = editCells(edited, { x: 0, y: 0 }, { x: 0, y: 0 }, 2, true)
  expect(usedColors(filled).map((entry) => entry.count)).toEqual([839, 2])
})

it("keeps transparent pixels empty and maps opaque pixels to the closest chosen swatch", () => {
  const palette = [{ hex: "#ffffff" }, { hex: "#ff0000" }, { hex: "#001aff" }]
  const data = Uint8ClampedArray.from([
    255, 0, 1, 255, 4, 19, 254, 190, 255, 255, 255, 127, 240, 239, 240, 255,
  ])
  expect(quantize(data, palette)).toEqual([2, 3, 0, 1])
})

it.each([
  null,
  {},
  { ...blankPattern(), version: 2 },
  { ...blankPattern(), columns: 4 },
  { ...blankPattern(), rows: "1" },
  { ...blankPattern(), palette: null },
  { ...blankPattern(), palette: [] },
  { ...blankPattern(), palette: [{ hex: "red" }] },
  { ...blankPattern(), palette: [{ hex: "#111111", code: "HAMA" }] },
  { ...blankPattern(), palette: [{ hex: "#111111", code: 18 }] },
  { ...blankPattern(), cells: "none" },
  { ...blankPattern(), cells: [0] },
  { ...blankPattern(), cells: [99, ...blankPattern().cells.slice(1)] },
])("rejects an invalid editable project %#", (payload) => {
  expect(() => parsePattern(JSON.stringify(payload))).toThrow(
    "Invalid fuse bead project"
  )
})
