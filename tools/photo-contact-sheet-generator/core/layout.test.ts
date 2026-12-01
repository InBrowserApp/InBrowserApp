import { describe, expect, test } from "vitest"
import {
  caption,
  contain,
  defaults,
  gridSize,
  makeLayout,
  pageItems,
  points,
  previewPixels,
  printPixels,
} from "./layout"

describe("contact sheet layout", () => {
  test("fits the default grid inside equal physical margins with separate captions", () => {
    const layout = makeLayout(defaults)
    expect(layout.paper).toEqual({ width: 210, height: 297 })
    expect(layout.cells).toHaveLength(12)
    const [first, second] = layout.cells
    const last = layout.cells.at(-1)!
    expect(first!.image.x).toBe(10)
    expect(first!.image.y).toBe(10)
    expect(second!.image.x - first!.image.x - first!.image.width).toBeCloseTo(4)
    expect(last.image.x + last.image.width).toBeCloseTo(200)
    expect(last.image.y + last.image.height + 5).toBeCloseTo(287)
    expect(
      first!.captionCenter - first!.image.y - first!.image.height
    ).toBeCloseTo(2.5)
  })

  test("uses Letter landscape and lays out RTL items from the right", () => {
    const layout = makeLayout(
      {
        ...defaults,
        paper: "letter",
        orientation: "landscape",
        grid: "2x3",
        showNames: false,
      },
      true
    )
    expect(layout.paper).toEqual({ width: 279.4, height: 215.9 })
    expect(gridSize("5x6", "landscape")).toEqual({ columns: 6, rows: 5 })
    expect(layout.cells).toHaveLength(6)
    expect(layout.cells[2]!.image.x).toBe(10)
    expect(layout.cells[0]!.image.x + layout.cells[0]!.image.width).toBeCloseTo(
      269.4
    )
    expect(
      layout.cells.at(-1)!.image.y + layout.cells.at(-1)!.image.height
    ).toBeCloseTo(205.9)
    expect(layout.showNames).toBe(false)
  })

  test("contains wide and tall photos without cropping any edge", () => {
    const cell = { x: 11, y: 20, width: 60, height: 60 }
    expect(contain({ width: 400, height: 200 }, cell)).toEqual({
      x: 11,
      y: 35,
      width: 60,
      height: 30,
    })
    expect(contain({ width: 200, height: 400 }, cell)).toEqual({
      x: 26,
      y: 20,
      width: 30,
      height: 60,
    })
  })

  test("keeps the last partial page and actual paper dimensions", () => {
    expect(pageItems(["one", "two", "three", "four", "five"], 2, 0)).toEqual([
      "one",
      "two",
    ])
    expect(pageItems(["one", "two", "three", "four", "five"], 2, 2)).toEqual([
      "five",
    ])
    expect(points(215.9)).toBeCloseTo(612)
    expect(points(279.4)).toBeCloseTo(792)
    expect(printPixels({ width: 210, height: 297 })).toEqual({
      width: 2480,
      height: 3508,
    })
    expect(printPixels({ width: 279.4, height: 215.9 })).toEqual({
      width: 3300,
      height: 2550,
    })
    expect(previewPixels({ width: 210, height: 297 }, 900)).toEqual({
      width: 636,
      height: 900,
    })
  })

  test("shortens a filename without splitting Unicode code points", () => {
    const measure = (text: string) => Array.from(text).length
    expect(caption("  照片 \t 01.jpg ", 25, measure)).toBe("照片 01.jpg")
    expect(caption("旅📷撮影番号の長いファイル#1.jpg", 6, measure)).toBe(
      "旅📷撮影番…"
    )
    expect(caption("IMG_001.jpg", 3, measure)).toBe("IM…")
  })
})
