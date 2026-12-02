import {
  AnnotationFlags,
  degrees,
  PDFDocument,
  PDFName,
  PDFNumber,
  StandardFonts,
} from "pdf-lib"
import { expect, test } from "vitest"
import { resizePdf } from "./pdf"

async function fixture() {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage([200, 400])
  page.setCropBox(20, 40, 160, 320)
  page.setBleedBox(0, 0, 200, 400)
  page.drawText("Selectable words", {
    x: 30,
    y: 300,
    font: await pdf.embedFont(StandardFonts.Helvetica),
  })
  const form = pdf.getForm().createTextField("notes")
  form.addToPage(page, { x: 60, y: 120, width: 100, height: 16 })
  form.setText("Retain this field")
  const outside = pdf.getForm().createCheckBox("outsideCrop")
  outside.addToPage(page, { x: 0, y: 80, width: 10, height: 10 })
  outside.check()
  const rotated = pdf.addPage([500, 300])
  rotated.setRotation(degrees(90))
  rotated.node.set(PDFName.of("UserUnit"), PDFNumber.of(2.5))
  const bytes = new Uint8Array(await pdf.save())
  return new File([bytes], "paper.pdf", { type: "application/pdf" })
}

const signal = new AbortController().signal

test("fits a cropped page into a wider physical format and scales its form widget", async () => {
  const file = await fixture()
  const result = await resizePdf(
    file,
    { paper: "letter", orientation: "landscape" },
    1,
    signal
  )
  const output = await PDFDocument.load(await result.arrayBuffer())
  const resized = output.getPage(0)
  expect(resized.getMediaBox()).toEqual({
    x: -204.75,
    y: 76.5,
    width: 792,
    height: 612,
  })
  expect(resized.getCropBox()).toEqual(resized.getMediaBox())
  expect(resized.getBleedBox()).toEqual(resized.getMediaBox())
  const field = output.getForm().getTextField("notes")
  expect(field.getText()).toBe("Retain this field")
  const original = (await PDFDocument.load(await file.arrayBuffer()))
    .getForm()
    .getTextField("notes")
    .acroField.getWidgets()[0]!
    .getRectangle()
  const scaled = field.acroField.getWidgets()[0]!.getRectangle()
  expect(scaled.x).toBeCloseTo(original.x * 1.9125)
  expect(scaled.y).toBeCloseTo(original.y * 1.9125)
  expect(scaled.width).toBeCloseTo(original.width * 1.9125)
  expect(scaled.height).toBeCloseTo(original.height * 1.9125)
  expect(field.acroField.getWidgets()[0]!.hasFlag(AnnotationFlags.Hidden)).toBe(
    false
  )
  const outside = output.getForm().getCheckBox("outsideCrop")
  expect(outside.isChecked()).toBe(true)
  expect(
    outside.acroField.getWidgets()[0]!.hasFlag(AnnotationFlags.Hidden)
  ).toBe(true)
  expect(output.getPage(1).getSize()).toEqual({ width: 500, height: 300 })
  expect(output.getPage(1).node.has(PDFName.of("UserUnit"))).toBe(true)
})

test("matches per-page orientation and normalizes physical dimensions with a UserUnit", async () => {
  const file = await fixture()
  const result = await resizePdf(
    file,
    { paper: "letter", orientation: "originalOrientation" },
    undefined,
    signal
  )
  const output = await PDFDocument.load(await result.arrayBuffer())
  expect(output.getPage(0).getSize()).toEqual({ width: 612, height: 792 })
  const rotated = output.getPage(1)
  expect(rotated.getRotation().angle).toBe(90)
  expect(rotated.getSize()).toEqual({ width: 792, height: 612 })
  expect(rotated.node.has(PDFName.of("UserUnit"))).toBe(false)
})
