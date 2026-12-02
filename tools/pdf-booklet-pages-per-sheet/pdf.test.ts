import { renderAnnotationPng } from "@workspace/pdf-reader/editing"
import {
  PDFBool,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFRawStream,
  StandardFonts,
  decodePDFRawStream,
  degrees,
} from "pdf-lib"
import { AnnotationType } from "pdfjs-dist"
import { expect, test, vi } from "vitest"
import { planPrinting, type Settings } from "./core/layout"
import { makePrintPdf } from "./pdf"

vi.mock("pdfjs-dist", async () => import("pdfjs-dist/legacy/build/pdf.mjs"))
vi.mock("@workspace/pdf-reader/editing", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/pdf-reader/editing")>()),
  renderAnnotationPng: vi.fn(),
}))

const booklet: Settings = {
  paper: "letter",
  margin: 0,
  mode: "booklet",
  binding: "leftBinding",
}

test("embeds rotated visible pages and preserves stored printable marks on the sheet", async () => {
  const document = await PDFDocument.create()
  document.setTitle("Illustrated booklet")
  const font = await document.embedFont(StandardFonts.Helvetica)
  const cover = document.addPage([250, 400])
  cover.setCropBox(5, 10, 200, 340)
  cover.setRotation(degrees(90))
  cover.drawText("Cover", { x: 20, y: 230, font })
  const field = document.getForm().createTextField("caption")
  field.addToPage(cover, { x: 25, y: 185, width: 150, height: 28 })
  field.setText("Printed caption")
  document.addPage([300, 400])
  const output = await makePrintPdf(
    new File([new Uint8Array(await document.save())], "book.pdf"),
    { getPage: vi.fn() },
    planPrinting(2, booklet)!,
    new AbortController().signal
  )
  const pdf = await PDFDocument.load(await output.arrayBuffer())
  expect(pdf.getTitle()).toBe("Illustrated booklet")
  expect(pdf.getPages().map((page) => page.getSize())).toEqual([
    { width: 792, height: 612 },
    { width: 792, height: 612 },
  ])
  const coverPage = pdf.getPage(0)
  expect(coverPage.node.Contents()).toBeDefined()
  expect(coverPage.node.Annots()?.size() ?? 0).toBe(0)
  expect(pdf.getPage(1).node.Contents()).toBeUndefined()
})

test("prints a PDF 1.7 text highlight without a stored appearance", async () => {
  const document = await PDFDocument.create()
  const page = document.addPage([320, 480])
  page.drawText("Highlighted text", { x: 65, y: 300 })
  page.node.addAnnot(
    document.context.register(
      document.context.obj({
        Type: "Annot",
        Subtype: "Highlight",
        Rect: [58, 286, 224, 334],
        QuadPoints: [58, 334, 224, 334, 58, 286, 224, 286],
        C: [1, 1, 0],
        F: 4,
      })
    )
  )
  const preview = { getPage: vi.fn() }
  const output = await makePrintPdf(
    new File([new Uint8Array(await document.save())], "highlight.pdf"),
    preview,
    planPrinting(1, booklet)!,
    new AbortController().signal
  )
  const result = await PDFDocument.load(await output.arrayBuffer())
  const resources = result.getPage(0).node.Resources()!
  const forms = resources.lookup(PDFName.of("XObject"), PDFDict)
  const embedded = forms.lookup(forms.keys()[0]!) as PDFRawStream
  const contents = new TextDecoder().decode(
    decodePDFRawStream(embedded).decode()
  )
  expect(contents).toContain("1 1 0 rg")
  expect(contents).toContain("166 48 l")
  expect(contents).toContain("Tj")
  expect(preview.getPage).not.toHaveBeenCalled()
})

test("copies the generated form appearance into an otherwise blank sheet", async () => {
  const document = await PDFDocument.create()
  const page = document.addPage([320, 480])
  const field = document.getForm().createTextField("approval")
  field.addToPage(page)
  field.setText("Approved")
  field.acroField.getWidgets()[0]!.dict.delete(PDFName.of("AP"))
  document.catalog
    .lookup(PDFName.of("AcroForm"), PDFDict)
    .set(PDFName.of("NeedAppearances"), PDFBool.True)
  const previewPage = {
    view: [0, 0, 320, 480],
    getAnnotations: vi
      .fn()
      .mockResolvedValue([
        { annotationType: AnnotationType.WIDGET, id: "approval" },
      ]),
  }
  const preview = { getPage: vi.fn().mockResolvedValue(previewPage) }
  const png =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBoAAAAhQCBmpSThwAAAABJRU5ErkJggg=="
  vi.mocked(renderAnnotationPng).mockResolvedValue(
    Uint8Array.from(Buffer.from(png, "base64")).buffer
  )
  const output = await makePrintPdf(
    new File(
      [new Uint8Array(await document.save({ updateFieldAppearances: false }))],
      "form.pdf"
    ),
    preview,
    planPrinting(1, booklet)!,
    new AbortController().signal
  )
  expect(renderAnnotationPng).toHaveBeenCalledWith(
    previewPage,
    new Set(["approval"]),
    expect.any(AbortSignal),
    { intent: "print" }
  )
  const result = await PDFDocument.load(await output.arrayBuffer())
  const resources = result.getPage(0).node.Resources()!
  const forms = resources.lookup(PDFName.of("XObject"), PDFDict)
  const form = forms.lookup(forms.keys()[0]!) as PDFRawStream
  const images = form.dict
    .lookup(PDFName.of("Resources"), PDFDict)
    .lookup(PDFName.of("XObject"), PDFDict)
  const image = images.lookup(images.keys()[0]!) as PDFRawStream
  expect(image.dict.get(PDFName.of("Subtype"))).toBe(PDFName.of("Image"))
  expect(image.dict.lookup(PDFName.of("SMask"))).toBeInstanceOf(PDFRawStream)
})
