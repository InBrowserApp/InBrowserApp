import type { PDFDocumentProxy, PageViewport } from "pdfjs-dist"
import { degrees, PDFDocument, StandardFonts } from "pdf-lib"
import { expect, test, vi } from "vitest"
import { cropPdf, type Preview } from "./pdf"

function view(
  width: number,
  height: number,
  convertToPdfPoint = (x: number, y: number) => [x, height - y]
) {
  return { width, height, convertToPdfPoint } as PageViewport
}

async function fixture() {
  const document = await PDFDocument.create()
  const font = await document.embedFont(StandardFonts.Helvetica)
  document.addPage([612, 792]).drawText("Delivery summary", { font })
  const rotated = document.addPage([700, 500])
  rotated.setCropBox(30, 60, 500, 310)
  rotated.setRotation(degrees(90))
  const file = new File([new Uint8Array(await document.save())], "report.pdf")
  const views = [view(612, 792), view(310, 500, (x, y) => [30 + y, 60 + x])]
  const pdf = {
    numPages: views.length,
    getPage: vi.fn(async (page: number) => ({
      getViewport: () => views[page - 1],
    })),
  } as unknown as PDFDocumentProxy
  const previews = views.map((view) => ({
    view,
    canvas: globalThis.document.createElement("canvas"),
    content: undefined,
  })) satisfies Preview[]
  return { file, pdf, previews }
}

const signal = new AbortController().signal

test("writes a rotated crop into the selected page while preserving its media box and other pages", async () => {
  const { file, pdf, previews } = await fixture()
  const progress = vi.fn()
  const result = await cropPdf(
    file,
    pdf,
    { mode: "manual", margins: { top: 10, right: 3, bottom: 9, left: 6 } },
    2,
    { pageNumber: 2, preview: previews[1]! },
    signal,
    progress
  )
  const saved = await PDFDocument.load(await result.arrayBuffer())
  expect(saved.getPageCount()).toBe(2)
  expect(saved.getPage(0).getCropBox()).toEqual({
    x: 0,
    y: 0,
    width: 612,
    height: 792,
  })
  expect(saved.getPage(1).getCropBox()).toEqual({
    x: 40,
    y: 66,
    width: 481,
    height: 301,
  })
  expect(saved.getPage(1).getMediaBox()).toEqual({
    x: 0,
    y: 0,
    width: 700,
    height: 500,
  })
  expect(saved.getPage(1).getRotation().angle).toBe(90)
  expect(progress).toHaveBeenCalledExactlyOnceWith(1, 1)
})

test("identifies a smaller page when applying margins to mixed page sizes", async () => {
  const { file, pdf, previews } = await fixture()
  await expect(
    cropPdf(
      file,
      pdf,
      { mode: "manual", margins: { top: 0, right: 150, bottom: 0, left: 200 } },
      undefined,
      { pageNumber: 1, preview: previews[0]! },
      signal,
      vi.fn()
    )
  ).rejects.toMatchObject({ pageNumber: 2 })
})
