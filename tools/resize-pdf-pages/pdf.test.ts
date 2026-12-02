import {
  AnnotationFlags,
  degrees,
  PDFArray,
  PDFDict,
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
  const split = pdf.getForm().createCheckBox("partlyCropped")
  split.addToPage(page, { x: 10, y: 90, width: 22, height: 14 })
  split.check()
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
  const partlyCropped = output.getForm().getCheckBox("partlyCropped")
  const partlyVisible = partlyCropped.acroField.getWidgets()[0]!
  expect(partlyCropped.isChecked()).toBe(true)
  expect(partlyVisible.hasFlag(AnnotationFlags.Hidden)).toBe(false)
  expect(partlyVisible.getRectangle().x).toBeCloseTo(20 * 1.9125)
  expect(partlyVisible.getRectangle().width).toBeLessThan(22 * 1.9125)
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

test("updates shared local destinations once, keeping link zoom and unrelated destinations", async () => {
  const pdf = await PDFDocument.create()
  const first = pdf.addPage([510, 440])
  const target = pdf.addPage([200, 400])
  const { context } = pdf
  const xyz = PDFName.of("XYZ")
  const destination = context.register(
    context.obj([target.ref, xyz, 50, 310, 2])
  )
  pdf.catalog.set(PDFName.of("OpenAction"), destination)
  first.node.addAnnot(
    context.register(
      context.obj({
        Type: "Annot",
        Subtype: "Link",
        Rect: [20, 20, 120, 50],
        Dest: destination,
      })
    )
  )
  const named = context.obj({
    region: [target.ref, PDFName.of("FitR"), 20, 80, 60, 100],
    other: [first.ref, xyz, 30, 120, null],
    remote: [0, xyz, 40, 200, 1],
  })
  pdf.catalog.set(PDFName.of("Dests"), named)
  const bytes = new Uint8Array(await pdf.save())
  const file = new File([bytes], "destinations.pdf")
  const result = await resizePdf(
    file,
    { paper: "letter", orientation: "portrait" },
    2,
    signal
  )
  const output = await PDFDocument.load(await result.arrayBuffer())
  const shared = output.catalog.lookup(PDFName.of("OpenAction"), PDFArray)
  const coords = (array: PDFArray, indexes: number[]) =>
    indexes.map((index) => array.lookup(index, PDFNumber).asNumber())
  expect(coords(shared, [2, 3, 4])).toEqual([99, 613.8, 2])
  const link = output.getPage(0).node.Annots()!.lookup(0, PDFDict)
  expect(link.lookup(PDFName.of("Dest"), PDFArray)).toBe(shared)
  const saved = output.catalog.lookup(PDFName.of("Dests"), PDFDict)
  expect(
    coords(saved.lookup(PDFName.of("region"), PDFArray), [2, 3, 4, 5])
  ).toEqual([39.6, 158.4, 118.8, 198])
  expect(coords(saved.lookup(PDFName.of("other"), PDFArray), [2, 3])).toEqual([
    30, 120,
  ])
  expect(
    coords(saved.lookup(PDFName.of("remote"), PDFArray), [2, 3, 4])
  ).toEqual([40, 200, 1])
})
