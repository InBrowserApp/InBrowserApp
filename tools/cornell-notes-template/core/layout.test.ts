import { expect, test } from "vitest"
import {
  PDFDocument,
  decodePDFRawStream,
  type PDFArray,
  PDFRawStream,
  PrintScaling,
} from "pdf-lib"
import { layout } from "./layout"
import { createPaper } from "./pdf"
test("keeps a 55 mm cue column and a full-width 50 mm summary inside print margins", async () => {
  for (const paper of ["a4", "letter"] as const)
    for (const side of ["left", "right"] as const)
      for (const style of ["lined", "grid", "blank"] as const) {
        const page = layout({ paper, side, style })
        const { frame, guides, width, height } = page
        const left = Math.min(...frame.map((l) => l.x1)),
          right = width - left
        const divider = frame.find(
          (l) =>
            l.x1 === l.x2 && l.x1 > left && l.x1 < right && l.y2 - l.y1 > 100
        )!
        expect(
          side === "left" ? divider.x1 - left : right - divider.x1
        ).toBeCloseTo(55)
        expect(Math.max(...frame.map((l) => l.y2)) - divider.y2).toBeCloseTo(50)
        expect(
          [...frame, ...guides].every(
            (l) =>
              l.x1 >= 12 &&
              l.x2 <= width - 12 &&
              l.y1 >= 12 &&
              l.y2 <= height - 12
          )
        ).toBe(true)
        if (style === "blank") expect(guides).toEqual([])
        if (style === "lined") {
          const body = guides.filter((line) => line.y1 < divider.y2)
          expect(body).toHaveLength(paper === "a4" ? 24 : 22)
          expect(guides.length - body.length).toBe(5)
          expect(guides.every((l) => l.x1 === left && l.x2 === right)).toBe(
            true
          )
        }
        if (style === "grid") {
          const vertical = guides.filter((l) => l.x1 === l.x2)
          expect(vertical.length).toBe(paper === "a4" ? 25 : 26)
          expect(
            vertical.every((l) =>
              side === "left" ? l.x1 > divider.x1 : l.x1 < divider.x1
            )
          ).toBe(true)
          expect(vertical[1]!.x1 - vertical[0]!.x1).toBeCloseTo(5)
        }
        const pdf = await PDFDocument.load(
          await createPaper(page, "康奈尔笔记")
        )
        expect(pdf.getTitle()).toBe("康奈尔笔记")
        expect(pdf.getPageCount()).toBe(1)
        expect(
          pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()
        ).toBe(PrintScaling.None)
        const streams = pdf.getPage(0).node.Contents() as PDFArray
        const stream = streams.lookup(0, PDFRawStream)
        const content = new TextDecoder().decode(
          decodePDFRawStream(stream).decode()
        )
        expect(content.match(/^S$/gm)).toHaveLength(
          frame.length + guides.length
        )
        expect(pdf.getPage(0).getWidth()).toBeCloseTo(
          paper === "a4" ? 595.276 : 612
        )
        expect(pdf.getPage(0).getHeight()).toBeCloseTo(
          paper === "a4" ? 841.89 : 792
        )
      }
})
