import { expect, test } from "vitest"
import { PDFDocument } from "pdf-lib"
import { layout, steps, type Settings } from "./grid"
import { createPaper } from "./pdf"
const defaults: Settings = {
  paper: "a4",
  style: "square",
  color: "gray",
  spacing: "5",
}

test("centers complete cells on both paper sizes for every spacing", () => {
  for (const paper of ["a4", "letter"] as const)
    for (const spacing of Object.keys(steps) as Settings["spacing"][]) {
      const { width, height, xs, ys } = layout({ ...defaults, paper, spacing })
      for (const [size, axis] of [
        [width, xs],
        [height, ys],
      ] as const) {
        expect(axis[0]).toBeGreaterThanOrEqual(10)
        expect(axis[0]! + axis.at(-1)!).toBeCloseTo(size)
        expect(axis[0]!).toBeLessThan(10 + steps[spacing] / 2)
        expect(axis[1]! - axis[0]!).toBeCloseTo(steps[spacing])
      }
    }
})
test("starts heavy rules at the top left and repeats them every five cells", () => {
  const { lines, xs, ys } = layout({ ...defaults, style: "major" })
  expect(xs.length - 1).toBe(38)
  expect(ys.length - 1).toBe(55)
  expect(lines.filter((line) => line.weight === 0.34)).toHaveLength(8 + 12)
  expect(lines[5]!.x1 - lines[0]!.x1).toBe(25)
  expect(lines[xs.length + 5]!.y1 - lines[xs.length]!.y1).toBe(25)
})
test.each([
  ["a4", (210 * 72) / 25.4, (297 * 72) / 25.4],
  ["letter", 612, 792],
] as const)(
  "writes a single %s page at physical dimensions",
  async (paper, width, height) => {
    const data = await createPaper(
      layout({ ...defaults, paper }),
      "Graph paper"
    )
    const pdf = await PDFDocument.load(data)
    expect(pdf.getPageCount()).toBe(1)
    expect(pdf.getTitle()).toBe("Graph paper")
    expect(pdf.getPage(0).getWidth()).toBeCloseTo(width)
    expect(pdf.getPage(0).getHeight()).toBeCloseTo(height)
  }
)
