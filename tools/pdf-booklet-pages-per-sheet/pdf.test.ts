import { PDFDocument, StandardFonts, degrees } from "pdf-lib"
import { expect, test } from "vitest"
import { planPrinting, type Settings } from "./core/layout"
import { makePrintPdf } from "./pdf"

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
