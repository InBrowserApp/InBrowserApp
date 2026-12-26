import { expect, it } from "vitest"
import { encodeCursor, pixel, sizes } from "./cursor"

it.each(sizes)(
  "writes a %i px cursor with a top-left hotspot and bottom-up BGRA pixels",
  (size) => {
    const pixels = new Uint8ClampedArray(size * size * 4)
    pixels.set([12, 34, 56, 128])
    pixels.set([22, 33, 44, 255], pixels.length - 4)
    const bytes = encodeCursor(size, pixels, 3, 5)
    const view = new DataView(bytes.buffer)
    expect(Array.from(bytes.subarray(0, 14))).toEqual([
      0,
      0,
      2,
      0,
      1,
      0,
      size,
      size,
      0,
      0,
      3,
      0,
      5,
      0,
    ])
    expect(view.getUint32(14, true)).toBe(bytes.length - 22)
    expect(view.getUint32(18, true)).toBe(22)
    expect(view.getUint32(30, true)).toBe(size * 2)
    const mask = 62 + pixels.length
    expect(
      Array.from(bytes.subarray(62 + 4 * size - 4, 62 + 4 * size))
    ).toEqual([44, 33, 22, 255])
    expect(
      Array.from(bytes.subarray(mask - 4 * size, mask - 4 * size + 4))
    ).toEqual([56, 34, 12, 128])
    expect(bytes[mask + size / 8 - 1]).toBe(254)
    const stride = size <= 32 ? 4 : 8
    expect(bytes.length).toBe(mask + stride * size)
    expect(bytes[bytes.length - stride]).toBe(127)
    expect(
      bytes.slice(bytes.length - stride + size / 8).every((n) => n === 0)
    ).toBe(true)
  }
)
it("keeps edge selections inside the frame", () => {
  expect(pixel(0, 32)).toBe(0)
  expect(pixel(1, 32)).toBe(31)
  expect(pixel(0.5, 48)).toBe(24)
})
