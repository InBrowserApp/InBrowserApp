import {
  decodePDFRawStream,
  PDFArray,
  PDFDocument,
  type PDFRawStream,
} from "pdf-lib"
import { expect, it } from "vitest"
import { createTestPage } from "./test-page"

const title = "打印机测试页"

it.each([
  ["a4", "color", 595.28, 841.89],
  ["a4", "grayscale", 595.28, 841.89],
  ["letter", "color", 612, 792],
  ["letter", "grayscale", 612, 792],
] as const)(
  "generates one %s %s vector page at the exact paper size",
  async (paper, mode, width, height) => {
    const document = await PDFDocument.load(
      await createTestPage(paper, mode, title)
    )
    expect(document.getTitle()).toBe(title)
    expect(document.getPageCount()).toBe(1)
    const page = document.getPage(0)
    expect(page.getSize()).toEqual({ width, height })
    const streams = page.node.Contents() as PDFArray
    const content = streams
      .asArray()
      .map((ref) =>
        new TextDecoder().decode(
          decodePDFRawStream(
            document.context.lookup(ref) as PDFRawStream
          ).decode()
        )
      )
      .join("\n")

    // The marked line measures 100 mm in PDF points, before any print scaling.
    const ruler = content.match(/^42 107 m\n([\d.]+) 107 l$/m)
    expect(((Number(ruler?.[1]) - 42) * 25.4) / 72).toBeCloseTo(100, 5)
    expect(content).toMatch(/^0.25 w$/m)
    expect(content).toMatch(/^1 w$/m)
    expect(content).toMatch(/^0 g$/m)
    expect(content).toMatch(/^1 g$/m)
    expect(content).not.toMatch(/ Do$/m)

    const swatches = content.match(/^[\d.]+ [\d.]+ [\d.]+ [\d.]+ k$/gm) ?? []
    if (mode === "color") {
      expect(swatches).toHaveLength(16)
      for (const exact of [
        "1 0 0 0 k",
        "0 1 0 0 k",
        "0 0 1 0 k",
        "0 0 0 1 k",
      ]) {
        expect(swatches).toContain(exact)
      }
    } else {
      expect(swatches).toHaveLength(0)
    }
  }
)
