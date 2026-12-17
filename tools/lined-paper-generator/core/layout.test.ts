import { expect, test } from "vitest"
import { PDFDocument } from "pdf-lib"
import { layout, spacing } from "./layout"
import { createPaper } from "./pdf"
test("uses exact US ruling intervals and physical margin positions", () => {
  for (const [value, fraction] of [
    ["narrow", 1 / 4],
    ["college", 9 / 32],
    ["wide", 11 / 32],
  ] as const) {
    for (const style of ["left", "right"] as const) {
      const { lines, width, count } = layout({
        paper: "letter",
        style,
        color: "blue",
        spacing: value,
      })
      expect(lines[10]!.y1 - lines[0]!.y1).toBeCloseTo(254 * fraction, 8)
      expect(lines[count]!.x1).toBeCloseTo(style === "left" ? 32 : width - 32)
      expect(lines[count]!.x1).toBe(lines[count]!.x2)
      expect(lines[count - 1]!.y1).toBeLessThanOrEqual(279.4 - 12)
    }
  }
})
test("centers dashed guides and leaves descender space", async () => {
  for (const key of Object.keys(spacing) as (keyof typeof spacing)[]) {
    const { lines, count } = layout({
      paper: "a4",
      style: "practice",
      color: "gray",
      spacing: key,
    })
    expect(lines[1]?.dashed).toBe(true)
    expect(lines[1]!.y1).toBeCloseTo((lines[0]!.y1 + lines[2]!.y1) / 2)
    expect(lines[3]!.y1 - lines[2]!.y1).toBeCloseTo(spacing[key] / 2)
    expect(lines[count * 3 - 1]!.y1 + spacing[key] / 2).toBeLessThanOrEqual(285)
  }
  const pdf = await PDFDocument.load(
    await createPaper(
      layout({
        paper: "letter",
        style: "right",
        color: "gray",
        spacing: "college",
      }),
      "Paper"
    )
  )
  expect(pdf.getPageCount()).toBe(1)
  expect(pdf.getPage(0).getWidth()).toBeCloseTo(612)
  expect(pdf.getPage(0).getHeight()).toBeCloseTo(792)
})
