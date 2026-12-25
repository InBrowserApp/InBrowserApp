import { expect, test } from "vitest"
import { tiles } from "./grid"

test("uses shared cuts and numbers tiles left to right, then top to bottom", () => {
  const pieces = tiles({ width: 1000, height: 501 }, 2, 3)
  expect(pieces.slice(0, 3).map((t) => t.width)).toEqual([333, 334, 333])
  expect(pieces[3]).toEqual({
    x: 0,
    y: 251,
    width: 333,
    height: 250,
    name: "tile-004.png",
  })
})
test("covers every pixel exactly once even in thin and uneven grids", () => {
  for (const [width, height] of [
    [1, 12],
    [13, 1],
    [23, 31],
    [10, 10],
  ] as const) {
    for (let rows = 1; rows <= 10; rows++)
      for (let cols = 1; cols <= 10; cols++) {
        const parts = tiles({ width, height }, rows, cols)
        if (rows > height || cols > width || rows * cols === 1) {
          expect(parts).toEqual([])
          continue
        }
        const seen = new Uint8Array(width * height)
        for (const t of parts) {
          for (let y = t.y; y < t.y + t.height; y++)
            for (let x = t.x; x < t.x + t.width; x++) seen[y * width + x]!++
        }
        expect(seen.every((n) => n === 1)).toBe(true)
        expect(parts.length).toBe(rows * cols)
      }
  }
})
