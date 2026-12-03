import { PDFDocument } from "pdf-lib"
import { describe, expect, it } from "vitest"

import { printLayout } from "./dieline"
import { exportDielinePdf } from "./pdf"

function layoutFor(...parameters: Parameters<typeof printLayout>) {
  const result = printLayout(...parameters)
  if (typeof result === "string") throw new Error(result)
  return result
}

describe("reverse tuck end box", () => {
  it("uses alternating panel widths and a ruler of exactly 50 mm", () => {
    const layout = layoutFor(50, 25, 80, "A4")
    expect(layout.template).toEqual([162, 155])
    expect(layout.page).toEqual([210, 297])
    const walls = layout.folds.slice(0, 4)
    const wallXs = walls.map(([[x]]) => x)
    expect(wallXs.slice(1).map((x, index) => x - wallXs[index]!)).toEqual([
      25, 50, 25,
    ])
    expect(walls.map(([[, top], [, bottom]]) => bottom - top)).toEqual([
      80, 80, 80, 80,
    ])
    expect(layout.ruler[1][0] - layout.ruler[0][0]).toBe(50)
    expect(layout.outline.every(([x, y]) => x >= 10 && y >= 10)).toBe(true)
  })

  it("hinges the two long closures on opposite wall panels", () => {
    const { folds } = layoutFor(50, 25, 80, "A4")
    const wideHinges = folds.filter(
      ([[x1, y1], [x2, y2]]) => y1 === y2 && x2 - x1 === 50
    )
    expect(wideHinges).toEqual([
      [
        [61, 102.5],
        [111, 102.5],
      ],
      [
        [136, 182.5],
        [186, 182.5],
      ],
    ])
  })

  it("turns standard paper or expands the sheet without shrinking the dieline", () => {
    const landscape = layoutFor(75, 25, 55, "A4")
    expect(landscape.page).toEqual([297, 210])
    const auto = layoutFor(150, 80, 120, "A4")
    const custom = layoutFor(150, 80, 120, "custom")
    expect(auto).toEqual(custom)
    expect(auto.page).toEqual([492, 344])
    expect(printLayout(0, 25, 80, "A4")).toBe("invalidDimensions")
    expect(printLayout(2000, 1000, 500, "custom")).toBe("tooLarge")
  })

  it("writes the chosen sheet at 72 PDF points per inch", async () => {
    for (const layout of [
      layoutFor(75, 25, 55, "A4"),
      layoutFor(150, 80, 120, "custom"),
    ]) {
      const document = await PDFDocument.load(await exportDielinePdf(layout))
      expect(document.getPageCount()).toBe(1)
      const size = document.getPage(0).getSize()
      expect((size.width * 25.4) / 72).toBeCloseTo(layout.page[0])
      expect((size.height * 25.4) / 72).toBeCloseTo(layout.page[1])
    }
  })
})
