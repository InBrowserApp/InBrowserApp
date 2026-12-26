import { it, expect } from "vitest"
import { distances, fits, paint, maxWidth } from "./outline"

function pixels(width: number, height: number) {
  return {
    width,
    height,
    data: new Uint8ClampedArray(width * height * 4),
  } as ImageData
}
it("bounds decoded size and requires both foreground and background", () => {
  expect(fits({ width: 3000, height: 2000 })).toBe(true)
  expect(fits({ width: 3000, height: 2001 })).toBe(false)
  expect(fits({ width: 6001, height: 1 })).toBe(false)
  const src = pixels(2, 1)
  src.data[3] = 127
  expect(distances(src)).toBe("empty")
  src.data[3] = 128
  src.data[7] = 255
  expect(distances(src)).toBe("opaque")
})
it("matches nearest-point distances at edges and between disconnected parts", () => {
  const src = pixels(9, 12)
  const points = [
    [0, 2],
    [4, 9],
    [6, 1],
    [8, 11],
    [7, 8],
    [8, 4],
    [4, 4],
  ] as const
  for (const [x, y] of points) src.data[(y * 9 + x) * 4 + 3] = 128
  const map = distances(src) as Uint16Array
  const stride = src.width + maxWidth * 2
  const reference = map.map((_, i) => {
    const x = (i % stride) - maxWidth,
      y = Math.floor(i / stride) - maxWidth
    return Math.min(
      (maxWidth + 1) ** 2,
      ...points.map(([u, v]) => (x - u) ** 2 + (y - v) ** 2)
    )
  })
  expect(map).toEqual(reference)
})
it("paints the requested color, rounds corners and leaves distant pixels clear", () => {
  const src = pixels(2, 1)
  src.data[3] = 255
  const dst = pixels(4, 3)
  paint(dst, distances(src) as Uint16Array, 1, "#1A60F3")
  expect(Array.from(dst.data.slice(0, 8))).toEqual([
    26, 96, 243, 149, 26, 96, 243, 255,
  ])
  expect(dst.data[15]).toBe(0)
})
