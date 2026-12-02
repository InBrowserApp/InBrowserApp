import { expect, it } from "vitest"
import {
  blankPattern,
  countThreads,
  examplePattern,
  fillArea,
  paintLine,
  parsePattern,
  resizePattern,
} from "./pattern"
import { makeHistory, reduceHistory } from "@workspace/grid-drawing"

it("creates a chart with a complete grid and counts the threads", () => {
  const example = examplePattern()
  expect(example.cells).toHaveLength(example.width * example.height)
  expect(countThreads(example).slice(3, 9)).toEqual([30, 12, 0, 0, 23, 23])
  expect(parsePattern(JSON.stringify(example))).toEqual(example)
})

it("connects diagonal, reverse and vertical drag positions without gaps", () => {
  const start = blankPattern(4, 4)
  const diagonal = paintLine(start, { x: 3, y: 3 }, { x: 0, y: 0 }, 3)
  expect(diagonal.cells).toEqual([
    3, 0, 0, 0, 0, 3, 0, 0, 0, 0, 3, 0, 0, 0, 0, 3,
  ])
  const vertical = paintLine(diagonal, { x: 3, y: 0 }, { x: 3, y: 3 }, 3)
  expect(vertical.cells.filter((cell) => cell === 3)).toHaveLength(7)
  expect(paintLine(vertical, { x: 3, y: 3 }, { x: 3, y: 0 }, 3)).toBe(vertical)
})

it("fills contiguous squares without leaking across a divider", () => {
  const pattern = paintLine(
    blankPattern(4, 4),
    { x: 1, y: 0 },
    { x: 1, y: 3 },
    2
  )
  const filled = fillArea(pattern, { x: 2, y: 0 }, 4)
  expect(filled.cells).toEqual([0, 2, 4, 4, 0, 2, 4, 4, 0, 2, 4, 4, 0, 2, 4, 4])
  expect(fillArea(filled, { x: 3, y: 3 }, 4)).toBe(filled)
  expect(fillArea(filled, { x: 1, y: 2 }, 0).cells).toEqual([
    0, 0, 4, 4, 0, 0, 4, 4, 0, 0, 4, 4, 0, 0, 4, 4,
  ])
})

it("keeps the upper-left cells when resizing", () => {
  const original = paintLine(
    blankPattern(8, 8),
    { x: 0, y: 0 },
    { x: 5, y: 5 },
    3
  )
  const cropped = resizePattern(original, 4, 4)
  expect(cropped.cells.filter(Boolean)).toHaveLength(4)
  const expanded = resizePattern(cropped, 9, 7)
  expect(expanded.cells.filter(Boolean)).toHaveLength(4)
  expect(expanded.cells[3 * 9 + 3]).toBe(3)
})

it.each([
  null,
  {},
  { ...blankPattern(), version: 2 },
  { ...blankPattern(), width: 97 },
  { ...blankPattern(), height: 4.5 },
  { ...blankPattern(), fabric: "14" },
  { ...blankPattern(), palette: "" },
  { ...blankPattern(), palette: [] },
  { ...blankPattern(), palette: [null] },
  { ...blankPattern(), palette: [{ hex: "red" }] },
  { ...blankPattern(), palette: [{ hex: "#ffffff", code: "unknown" }] },
  { ...blankPattern(), cells: {} },
  { ...blankPattern(), cells: [1] },
  { ...blankPattern(), cells: [99, ...blankPattern().cells.slice(1)] },
])("rejects invalid project data %#", (project) => {
  expect(() => parsePattern(JSON.stringify(project))).toThrow(
    "Invalid cross stitch project"
  )
})

it("records a drag as one undo step and drops redo after a new edit", () => {
  const blank = blankPattern(4, 4)
  const first = paintLine(blank, { x: 0, y: 0 }, { x: 1, y: 1 }, 3)
  const second = paintLine(first, { x: 1, y: 1 }, { x: 2, y: 3 }, 3)
  const initial = makeHistory(blank)
  expect(reduceHistory(initial, { type: "undo" })).toBe(initial)
  expect(reduceHistory(initial, { type: "redo" })).toBe(initial)
  expect(reduceHistory(initial, { type: "update", pattern: blank })).toBe(
    initial
  )
  const dragging = reduceHistory(initial, { type: "update", pattern: first })
  const drawn = reduceHistory(dragging, { type: "continue", pattern: second })
  const undone = reduceHistory(drawn, { type: "undo" })
  expect(undone.present).toBe(blank)
  expect(reduceHistory(undone, { type: "redo" })).toEqual(drawn)
  expect(
    reduceHistory(undone, { type: "update", pattern: first }).future
  ).toEqual([])
  expect(reduceHistory(drawn, { type: "replace", pattern: first })).toEqual(
    makeHistory(first)
  )
})

it("keeps a project's saved color when a digital floss swatch changes", () => {
  const example = examplePattern()
  const palette = example.palette.map((thread) =>
    thread.code === "321" ? { ...thread, hex: "#c72b3c" } : thread
  )
  expect(parsePattern(JSON.stringify({ ...example, palette })).palette).toEqual(
    palette
  )
})
