import { expect, test } from "vitest"
import { cropRectangle, toPdfBox, visibleContent } from "./geometry"

function image(width: number, height: number): ImageData {
  return {
    data: new Uint8ClampedArray(width * height * 4).fill(255),
    width,
    height,
    colorSpace: "srgb",
  }
}

test("finds colored and dark content within a bright margin", () => {
  const page = image(7, 6)
  page.data.set([250, 100, 0, 255], (7 + 2) * 4)
  page.data.set([0, 0, 0, 255], (4 * 7 + 4) * 4)
  expect(visibleContent(page)).toEqual({ x: 2, y: 1, width: 3, height: 4 })
})

test("preserves pale art on white pages and tolerates a light scan background", () => {
  const paleArt = image(10, 8)
  paleArt.data.set([248, 251, 253, 255], (10 + 2) * 4)
  paleArt.data.set([40, 41, 42, 255], (6 * 10 + 7) * 4)
  expect(visibleContent(paleArt)).toEqual({ x: 2, y: 1, width: 6, height: 6 })

  const scan = image(10, 8)
  scan.data.fill(252)
  scan.data.set([248, 249, 251, 255], 0)
  scan.data.set([64, 70, 80, 255], (4 * 10 + 5) * 4)
  expect(visibleContent(scan)).toEqual({ x: 5, y: 4, width: 1, height: 1 })
})

test("keeps a white page at its original size", () => {
  const page = image(100, 120)
  expect(visibleContent(page)).toBeUndefined()
  expect(cropRectangle(page, { mode: "auto", padding: 4 })).toEqual({
    x: 0,
    y: 0,
    width: 100,
    height: 120,
  })
})

test("adds the requested white margin within the existing visible area", () => {
  expect(
    cropRectangle(
      { width: 100, height: 120 },
      { mode: "auto", padding: 6 },
      { x: 3, y: 30, width: 61, height: 88 }
    )
  ).toEqual({ x: 0, y: 24, width: 70, height: 96 })
})

test("applies asymmetric trims and rejects margins that would remove a whole dimension", () => {
  const margins = { top: 17, right: 5, bottom: 3, left: 12 }
  const settings = { mode: "manual", margins } as const
  expect(cropRectangle({ width: 100, height: 120 }, settings)).toEqual({
    x: 12,
    y: 17,
    width: 83,
    height: 100,
  })
  expect(cropRectangle({ width: 17, height: 120 }, settings)).toBeUndefined()
  expect(cropRectangle({ width: 100, height: 15 }, settings)).toBeUndefined()
})

test("maps crop edges to an offset PDF box on a rotated page with 2-point units", () => {
  const view = {
    convertToPdfPoint: (x: number, y: number) => [150 - y / 2, -17 + x / 2],
  }
  expect(toPdfBox(view, { x: 20, y: 30, width: 170, height: 80 })).toEqual({
    x: 95,
    y: -7,
    width: 40,
    height: 85,
  })
})
