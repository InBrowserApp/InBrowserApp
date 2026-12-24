import { expect, test } from "vitest"
import { encodeBmp } from "./bmp"
test("stores BGR pixels bottom up with four-byte row alignment", () => {
  const bytes = encodeBmp(
    1,
    2,
    24,
    128,
    () => new Uint8ClampedArray([1, 2, 3, 255, 4, 5, 6, 255])
  )
  const view = new DataView(bytes.buffer)
  expect(view.getUint16(0, true)).toBe(0x4d42)
  expect(view.getUint32(2, true)).toBe(62)
  expect(view.getUint32(10, true)).toBe(54)
  expect(view.getUint32(18, true)).toBe(1)
  expect(view.getUint32(22, true)).toBe(2)
  expect(view.getUint16(28, true)).toBe(24)
  expect(Array.from(bytes.subarray(54))).toEqual([6, 5, 4, 0, 3, 2, 1, 0])
})
test("writes a grayscale palette and luminance indices", () => {
  const bytes = encodeBmp(
    3,
    1,
    8,
    128,
    () =>
      new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255])
  )
  expect(Array.from(bytes.subarray(-8))).toEqual([
    255, 255, 255, 0, 76, 150, 29, 0,
  ])
})
test("packs monochrome bits high to low and includes threshold equality", () => {
  const bytes = encodeBmp(
    9,
    1,
    1,
    128,
    () =>
      new Uint8ClampedArray(
        [128, 127, 255, 0, 0, 0, 0, 255, 128].flatMap((v) => [v, v, v, 255])
      )
  )
  expect(Array.from(bytes.subarray(54))).toEqual([
    0, 0, 0, 0, 255, 255, 255, 0, 161, 128, 0, 0,
  ])
})
test("keeps strip boundaries in order", () => {
  const bytes = encodeBmp(1000, 501, 8, 128, (y, rows) =>
    new Uint8ClampedArray(4000 * rows).fill(y ? 80 : 200)
  )
  expect(bytes[1078]).toBe(80)
  expect(bytes[2078]).toBe(200)
})
