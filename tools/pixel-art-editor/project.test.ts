import { expect, it } from "vitest"
import {
  blankProject,
  changeFrames,
  exampleProject,
  MAX_FRAMES,
  paintFrame,
  parseProject,
  resizeProject,
} from "./project"

const origin = { x: 0, y: 0 }

it("opens a transparent starter project with four distinct campfire frames", () => {
  const example = exampleProject()
  expect(example.frames).toHaveLength(4)
  expect(
    example.frames.every(({ cells }) => cells.length === 256 && cells[0] === 0)
  ).toBe(true)
  expect(new Set(example.frames.map(({ cells }) => cells.join(","))).size).toBe(
    4
  )
  expect(parseProject(JSON.stringify(example))).toEqual(example)
  expect(
    blankProject(example).frames[0]?.cells.every((cell) => cell === 0)
  ).toBe(true)
})

it("changes frame sequence, edits copied pixels independently, and retains one frame", () => {
  const project = blankProject(exampleProject())
  const painted = paintFrame(project, 0, origin, origin, 2, false)
  const copy = changeFrames(painted, 0, "duplicate")
  expect(copy.selected).toBe(2)
  expect(copy.project.frames[1]?.cells).toEqual(painted.frames[0]?.cells)
  const edited = paintFrame(copy.project, 1, origin, origin, 0, false)
  expect(edited.frames.map((frame) => frame.cells[0])).toEqual([2, 0])
  const earlier = changeFrames(edited, 1, "earlier")
  expect(earlier.project.frames.map((frame) => frame.id)).toEqual([2, 1])
  expect(changeFrames(earlier.project, 0, "later").project).toEqual(edited)
  expect(changeFrames(earlier.project, 0, "earlier").project).toBe(
    earlier.project
  )
  const deleted = changeFrames(earlier.project, 0, "deleteFrame")
  expect(deleted.selected).toBe(1)
  expect(changeFrames(deleted.project, 0, "deleteFrame").project).toBe(
    deleted.project
  )
  expect(
    changeFrames(deleted.project, 0, "addFrame").project.frames[1]?.cells
  ).toEqual(project.frames[0]?.cells)
  const full = {
    ...project,
    frames: Array.from({ length: MAX_FRAMES }, (_, i) => ({
      id: i + 1,
      cells: project.frames[0]!.cells,
    })),
  }
  expect(changeFrames(full, 0, "duplicate").project).toBe(full)
})

it("resizes every frame from the upper-left while preserving existing project snapshots", () => {
  const blank = blankProject({ ...exampleProject(), width: 2, height: 2 })
  const diagonal = paintFrame(blank, 0, origin, { x: 1, y: 1 }, 1, false)
  const two = changeFrames(diagonal, 0, "duplicate").project
  expect(resizeProject(two, 2, 2)).toBe(two)
  expect(resizeProject(two, 3, 2).frames.map(({ cells }) => cells)).toEqual([
    [1, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 1, 0],
  ])
  expect(resizeProject(two, 1, 1).frames.map(({ cells }) => cells)).toEqual([
    [1],
    [1],
  ])
  expect(two.frames[0]?.cells).toEqual([1, 0, 0, 1])
  const filled = paintFrame(blank, 0, origin, origin, 2, true)
  expect(filled.frames[0]?.cells).toEqual([2, 2, 2, 2])
  expect(paintFrame(filled, 0, origin, origin, 2, true)).toBe(filled)
})

it("rejects malformed projects before they reach the canvas", () => {
  const model = exampleProject()
  const first = model.frames[0]!
  for (const value of [
    null,
    {},
    { ...model, version: 2 },
    { ...model, width: 0 },
    { ...model, height: 65 },
    { ...model, fps: 25 },
    { ...model, palette: [] },
    { ...model, palette: ["red"] },
    { ...model, frames: [] },
    { ...model, frames: [first, first] },
    { ...model, frames: [null] },
    { ...model, frames: [{ ...first, id: 33 }] },
    { ...model, frames: [{ ...first, cells: [5] }] },
    { ...model, frames: [{ ...first, cells: Array(256).fill(100) }] },
  ])
    expect(() => parseProject(JSON.stringify(value))).toThrow(
      "Invalid pixel art project"
    )
})
