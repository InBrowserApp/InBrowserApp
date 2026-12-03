import { expect, test } from "vitest"
import { looksBlank } from "./blank-page"

const width = 250
const lightPaper = () => new Uint8ClampedArray(width * 200 * 4).fill(249)

function drawGray(pixels: Uint8ClampedArray, pixel: number, tone: number) {
  pixels.set([tone, tone, tone, 255], pixel * 4)
}

test("accepts a bright back with a few isolated dust specks", () => {
  const pixels = lightPaper()
  expect(looksBlank(pixels, width)).toBe(true)
  for (const pixel of [55, 13, width - 1, width, width + 12]) {
    drawGray(pixels, pixel, 70)
  }
  expect(looksBlank(pixels, width)).toBe(true)
  drawGray(pixels, 101, 70)
  expect(looksBlank(pixels, width)).toBe(false)
})

test.each([4, width + 3])(
  "keeps a small connected mark at pixel %i",
  (otherPixel) => {
    const pixels = lightPaper()
    drawGray(pixels, 3, 224)
    expect(looksBlank(pixels, width)).toBe(true)
    drawGray(pixels, otherPixel, 224)
    expect(looksBlank(pixels, width)).toBe(false)
  }
)

test("keeps widely shaded areas and connected colored marks out of suggestions", () => {
  const pixels = lightPaper()
  for (let pixel = 0; pixel < width; pixel++) drawGray(pixels, pixel, 238)
  expect(looksBlank(pixels, width)).toBe(true)
  drawGray(pixels, width, 238)
  expect(looksBlank(pixels, width)).toBe(false)

  const colored = lightPaper()
  colored.set([250, 210, 90, 255, 250, 210, 90, 255], 4)
  expect(looksBlank(colored, width)).toBe(false)
})
