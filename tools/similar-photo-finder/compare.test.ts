import { expect, it } from "vitest"
import { groupPhotos } from "./compare"

function gray(index: number, brightness: number, width = 400, height = width) {
  return {
    index,
    width,
    height,
    size: width * height,
    pixels: new Uint8ClampedArray(400).fill(brightness),
  }
}

it("groups resizes and recompressed copies and leads with the highest resolution", () => {
  const groups = groupPhotos([
    gray(0, 96),
    gray(1, 98, 1200),
    gray(2, 100, 640),
    gray(3, 156),
    gray(4, 98, 400, 360),
  ])
  expect(groups.map((group) => group.map(({ index }) => index))).toEqual([
    [1, 2, 0],
  ])
  expect(groups[0]![0]).toEqual({
    index: 1,
    width: 1200,
    height: 1200,
    size: 1440000,
  })
})

it("does not chain groups through an intermediate match", () => {
  const groups = groupPhotos([gray(0, 100), gray(1, 109), gray(2, 118)])
  expect(groups.map((group) => group.map(({ index }) => index))).toEqual([
    [0, 1],
  ])
})

it("keeps a substantial local difference from disappearing in the mean", () => {
  const middle = gray(0, 100)
  const changed = gray(1, 100)
  changed.pixels.fill(195, 0, 36)
  expect(groupPhotos([middle, changed])).toEqual([])
})
