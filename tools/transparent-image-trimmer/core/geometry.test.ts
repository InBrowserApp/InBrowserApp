import { expect, it } from "vitest"
import { fitPreview, paddedSize } from "./geometry"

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
