import { expect, test } from "vitest"
import { PDFDocument } from "pdf-lib"
import { layout, defaults } from "./layout"
import { createPaper } from "./pdf"
test("keeps ten rows of four measures after the treble clef", () => {
  const { lines, symbols } = layout({ ...defaults, style: "treble", bars: "4" })
  expect(symbols).toHaveLength(10)
  expect(lines).toHaveLength(90)
  expect(lines.slice(5, 9).map((l) => l.x1)).toEqual([67, 110, 153, 196])
})
test("connects paired staves and keeps the selected line spacing", () => {
  for (const spacing of ["1.5", "2", "3"] as const) {
    const { count, lines, symbols } = layout({
      ...defaults,
      style: "piano",
      spacing,
      bars: "8",
    })
    expect(count).toBe({ "1.5": 6, "2": 5, "3": 3 }[spacing])
    expect(symbols).toHaveLength(3 * count)
    for (const line of lines.filter((l) => l.x1 === l.x2))
      expect(line.y2 - line.y1).toBeCloseTo(Number(spacing) * 14)
    expect(lines[1]!.y1 - lines[0]!.y1).toBe(Number(spacing))
  }
})
test("prints six lines for guitar and a single clef for bass", () => {
  expect(layout({ ...defaults, style: "tab" }).lines).toHaveLength(60)
  expect(layout({ ...defaults, style: "bass" }).symbols).toHaveLength(10)
})
test.each([
  ["a4", 210, 297],
  ["letter", 215.9, 279.4],
] as const)("creates one vector page on %s", async (paper, w, h) => {
  const bytes = await createPaper(
    layout({ ...defaults, paper, style: "piano" }),
    "Piano"
  )
  const doc = await PDFDocument.load(bytes)
  expect(doc.getPageCount()).toBe(1)
  expect(doc.getTitle()).toBe("Piano")
  expect(doc.getPage(0).getWidth()).toBeCloseTo((w * 72) / 25.4)
  expect(doc.getPage(0).getHeight()).toBeCloseTo((h * 72) / 25.4)
})
