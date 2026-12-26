import { expect, test } from "vitest"
import { hasColor, ranges } from "./color"

function pixels(count: number, r: number, g: number, b: number) {
  const data = new Uint8ClampedArray(count * 4)
  for (let i = 0; i < data.length; i += 4) data.set([r, g, b, 255], i)
  return data
}

test("counts distinct color across any channel while ignoring neutral scans", () => {
  expect(hasColor(pixels(500, 255, 255, 255))).toBe(false)
  expect(hasColor(pixels(500, 0, 0, 0))).toBe(false)
  expect(hasColor(pixels(500, 120, 139, 125))).toBe(false)
  expect(hasColor(pixels(11, 0, 0, 255))).toBe(false)
  expect(hasColor(pixels(12, 100, 120, 110))).toBe(true)
  expect(hasColor(pixels(12, 240, 0, 240))).toBe(true)
  expect(hasColor(pixels(12, 0, 0, 255))).toBe(true)
})
test("uses one-based ASCII printer ranges and keeps gaps", () => {
  expect(ranges([])).toBe("")
  expect(ranges([1])).toBe("1")
  expect(ranges([1, 3, 4])).toBe("1, 3-4")
  expect(ranges([2, 5])).toBe("2, 5")
  expect(ranges([1, 2, 3, 4, 6, 8, 9])).toBe("1-4, 6, 8-9")
})
