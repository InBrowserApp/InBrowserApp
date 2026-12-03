import { expect, it } from "vitest"
import { initialBox } from "./geometry"
import {
  boxAtTime,
  editMosaic,
  motionExpression,
  movingRegion,
  putKeyframe,
} from "./motion"

const start = { time: 1, x: 10, y: 40 }
const end = { time: 3, x: 30, y: 10 }

it("holds the nearest anchor and interpolates the position with shared dimensions", () => {
  expect(boxAtTime(initialBox, [], 2)).toBe(initialBox)
  expect(boxAtTime(initialBox, [start, end], 0)).toEqual({
    ...initialBox,
    x: 10,
    y: 40,
  })
  expect(boxAtTime(initialBox, [start, end], 2)).toEqual({
    ...initialBox,
    x: 20,
    y: 25,
  })
  expect(boxAtTime(initialBox, [start, end], 4)).toEqual({
    ...initialBox,
    x: 30,
    y: 10,
  })
})

it("replaces an anchor on the same presented frame and sorts insertions", () => {
  expect(putKeyframe([end], 1, initialBox)).toEqual([
    { time: 1, x: 25, y: 30 },
    end,
  ])
  expect(putKeyframe([start, end], 1, initialBox)).toEqual([
    { time: 1, x: 25, y: 30 },
    end,
  ])
})

it("aligns the moving box to the chroma grid and keeps it inside the frame", () => {
  const size = { width: 320, height: 180 }
  const box = { ...initialBox, x: 79.5, y: 90 }
  expect(movingRegion(box, size, 32)).toEqual({
    x: 158,
    y: 106,
    width: 162,
    height: 74,
    columns: 6,
    rows: 3,
  })
  expect(motionExpression([start, end], "x", 320, 162)).toBe(
    "'2*clip(floor((10+(20)*clip((t-1)/2,0,1))*320/200),0,79)'"
  )
  expect(motionExpression([start, { ...end, x: start.x }], "x", 320, 162)).toBe(
    "'2*clip(floor((10)*320/200),0,79)'"
  )
})

it("moves all existing anchors on resize without recording a new position", () => {
  const current = { box: initialBox, keyframes: [start, end] }
  const at = boxAtTime(initialBox, current.keyframes, 2)
  const resized = editMosaic(
    current,
    { ...at, x: at.x - 5, width: at.width + 5 },
    2
  )
  expect(resized.keyframes).toEqual([
    { ...start, x: start.x - 5 },
    { ...end, x: end.x - 5 },
  ])
  expect(boxAtTime(resized.box, resized.keyframes, 2).width).toBe(55)
})
