import { expect, it } from "vitest"
import { readGrid } from "./grid"

function image(
  width: number,
  height: number,
  dark: (x: number, y: number) => boolean
): ImageData {
  const data = new Uint8ClampedArray(width * height * 4).fill(255)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (dark(x, y))
        data.fill(190, (y * width + x) * 4, (y * width + x) * 4 + 3)
    }
  }
  return { width, height, data, colorSpace: "srgb" }
}

it("detects intersecting rules inside image margins and ignores decorative edges", () => {
  const vertical = [12, 80, 184]
  const horizontal = [32, 58, 96]
  const grid = readGrid(
    image(
      202,
      120,
      (x, y) =>
        y < 7 ||
        (y === 20 && x > 5 && x < 192) ||
        (vertical.includes(x) && y >= 32 && y <= 96) ||
        (horizontal.includes(y) && x >= 12 && x <= 184)
    )
  )
  expect(grid).toEqual({ columns: vertical, rows: horizontal })
})

it("returns no grid for text-like lines without matching intersections", () => {
  expect(readGrid(image(80, 60, (x, y) => y === 30 && x > 5))).toEqual({
    columns: [],
    rows: [],
  })
})
