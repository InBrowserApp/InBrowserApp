import { expect, test } from "vitest"
import { degrees, PDFDocument } from "pdf-lib"
import { combine } from "./combine"
import { pairs } from "./plan"

async function scan(widths: number[], reverse = false) {
  const doc = await PDFDocument.create()
  for (const width of widths)
    doc.addPage([width, 400]).setRotation(degrees(270))
  const bytes = new Uint8Array(await doc.save())
  return { file: new File([bytes], "scan.pdf"), count: widths.length, reverse }
}
test.each([true, false])(
  "preserves sizes and composes rotation (rotate %s)",
  async (rotate) => {
    const front = await scan([105, 103, 101], true)
    const back = await scan([104, 102], true)
    const blob = await combine({ front, back, rotate })
    const doc = await PDFDocument.load(await blob.arrayBuffer())
    expect(doc.getPages().map((page) => page.getWidth())).toEqual([
      101, 102, 103, 104, 105,
    ])
    const angle = rotate ? 90 : 270
    expect(doc.getPages().map((page) => page.getRotation().angle)).toEqual([
      270,
      angle,
      270,
      angle,
      270,
    ])
  }
)
test("numbers trailing backs without gaps", () => {
  expect(
    pairs({ count: 1, reverse: false }, { count: 3, reverse: false })
  ).toEqual([
    [
      { side: 0, index: 0, output: 1 },
      { side: 1, index: 0, output: 2 },
    ],
    [null, { side: 1, index: 1, output: 3 }],
    [null, { side: 1, index: 2, output: 4 }],
  ])
})
test("refuses to export a different number of pages than previewed", async () => {
  const front = await scan([100])
  await expect(
    combine({ front, back: { ...front, count: 2 }, rotate: false })
  ).rejects.toThrow("Page count")
})
