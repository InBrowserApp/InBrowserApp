import { expect, it } from "vitest"
import { fitPreview, includeAlphaBounds, paddedSize } from "./geometry"

function alphaRegion(
  width: number,
  height: number,
  visible: [number, number, number][]
) {
  const data = new Uint8ClampedArray(width * height * 4)
  for (const [x, y, alpha] of visible) data[(y * width + x) * 4 + 3] = alpha
  return { data, width, height }
}

it("keeps a faint shadow or single visible pixel in the crop", () => {
  expect(
    includeAlphaBounds(alphaRegion(12, 9, [[6, 4, 1]]), { x: 0, y: 0 }, null)
  ).toEqual({
    x: 6,
    y: 4,
    width: 1,
    height: 1,
  })
  expect(
    includeAlphaBounds(
      alphaRegion(12, 9, [
        [6, 4, 255],
        [0, 8, 128],
        [11, 0, 1],
      ]),
      { x: 0, y: 0 },
      null
    )
  ).toEqual({ x: 0, y: 0, width: 12, height: 9 })
})

it("combines row strips without losing earlier or later content", () => {
  const first = includeAlphaBounds(
    alphaRegion(10, 128, [
      [4, 110, 255],
      [6, 127, 255],
    ]),
    { x: 0, y: 0 },
    null
  )
  const empty = includeAlphaBounds(
    alphaRegion(10, 128, []),
    { x: 0, y: 128 },
    first
  )
  expect(empty).toEqual(first)
  expect(
    includeAlphaBounds(
      alphaRegion(10, 48, [
        [2, 6, 64],
        [8, 16, 255],
      ]),
      { x: 0, y: 256 },
      empty
    )
  ).toEqual({ x: 2, y: 110, width: 7, height: 163 })
})

it("merges horizontal tiles even when their visible rows have different bounds", () => {
  const left = includeAlphaBounds(
    alphaRegion(10, 10, [[7, 8, 255]]),
    { x: 0, y: 128 },
    null
  )
  expect(
    includeAlphaBounds(
      alphaRegion(10, 10, [[3, 2, 255]]),
      { x: 10, y: 128 },
      left
    )
  ).toEqual({ x: 7, y: 130, width: 7, height: 7 })
})

it("reports an entirely clear image as no crop", () => {
  expect(
    includeAlphaBounds(alphaRegion(80, 40, []), { x: 0, y: 0 }, null)
  ).toBeNull()
})

it("adds uniform padding and scales only large previews", () => {
  expect(paddedSize({ width: 5, height: 3 }, 2)).toEqual({
    width: 9,
    height: 7,
  })
  expect(paddedSize({ width: 5, height: 3 }, 0)).toEqual({
    width: 5,
    height: 3,
  })
  expect(fitPreview({ width: 30, height: 48 })).toEqual({
    width: 30,
    height: 48,
  })
  expect(fitPreview({ width: 2400, height: 1200 })).toEqual({
    width: 720,
    height: 360,
  })
  expect(fitPreview({ width: 20000, height: 1 })).toEqual({
    width: 720,
    height: 1,
  })
})
