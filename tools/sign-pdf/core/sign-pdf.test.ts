import {
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFStream,
  degrees,
} from "pdf-lib"
import { expect, test, vi } from "vitest"
import { moveBox, sizeBox } from "./layout"
import { signPdf } from "./sign-pdf"
import type { PageView, Placement } from "../types"

const png =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg=="

test("fits signatures of different shapes and keeps them inside the page", () => {
  expect(sizeBox(0.85, 0.95, 50, 2)).toEqual({
    x: 0.5,
    y: 0.75,
    width: 0.5,
    height: 0.25,
  })
  const tall = sizeBox(-1, -2, 100, 0.25)
  expect(tall).toEqual({ x: 0, y: 0, width: 0.25, height: 1 })
  expect(moveBox(tall, 0.8, 0.6)).toEqual({ ...tall, x: 0.75 })
})

test("stamps rotated crop coordinates and stays visible over editable form fields", async () => {
  const input = await PDFDocument.create()
  input.setTitle("Original contract")
  const original = input.addPage([400, 520])
  original.setCropBox(10, 20, 300, 400)
  original.setRotation(degrees(90))
  const second = input.addPage([400, 520])
  second.node.addAnnot(input.context.register(PDFName.of("InvalidAnnotation")))
  second.node.addAnnot(
    input.context.register(
      input.context.obj({
        Type: "Annot",
        Subtype: "Link",
        Rect: [80, 240, 160, 260],
      })
    )
  )
  const field = input.getForm().createTextField("recipient")
  field.addToPage(second, { x: 250, y: 240, width: 100, height: 20 })
  field.addToPage(second, { x: 80, y: 320, width: 100, height: 20 })
  field.addToPage(second, { x: 80, y: 240, width: 100, height: 20 })
  field.setText("Ada")
  input.getForm().updateFieldAppearances()
  const widget = field.acroField.getWidgets().at(-1)!
  const { x, y, width, height } = widget.getRectangle()
  widget.setRectangle({
    x: x + width,
    y: y + height,
    width: -width,
    height: -height,
  })
  widget.dict.set(
    PDFName.of("Subtype"),
    input.context.register(PDFName.of("Widget"))
  )
  const source = await input.save({ updateFieldAppearances: false })
  const rotation = {
    width: 400,
    height: 300,
    rotation: 90,
    convertToPdfPoint: (x: number, y: number) => [y + 10, x + 20],
  } as PageView
  const normal = {
    width: 400,
    height: 520,
    rotation: 0,
    convertToPdfPoint: (x: number, y: number) => [x, 520 - y],
  } as PageView
  const image = { url: png, aspect: 4 }
  const placements: Placement[] = [
    {
      id: 1,
      page: 1,
      image,
      view: rotation,
      box: { x: 0.25, y: 0.25, width: 0.3, height: 0.1 },
    },
    {
      id: 2,
      page: 2,
      image,
      view: normal,
      box: { x: 0.2, y: 0.5, width: 0.2, height: 20 / 520 },
    },
  ]
  const embed = vi.spyOn(PDFDocument.prototype, "embedPng")
  try {
    const result = await signPdf(new Uint8Array(source).buffer, placements)
    const saved = await PDFDocument.load(result)
    expect(saved.getTitle()).toBe("Original contract")
    expect(saved.getPageCount()).toBe(2)
    const recipient = saved.getForm().getTextField("recipient")
    expect(recipient.getText()).toBe("Ada")
    expect(recipient.isReadOnly()).toBe(false)
    expect(saved.getPage(0).getCropBox()).toEqual(original.getCropBox())
    expect(saved.getPage(0).getRotation()).toEqual(degrees(90))
    expect(embed).toHaveBeenCalledOnce()
    const stamp = saved.getPage(0).node.Annots()!.lookup(0, PDFDict)
    expect(stamp.lookup(PDFName.of("Subtype"), PDFName).decodeText()).toBe(
      "Stamp"
    )
    expect(stamp.lookup(PDFName.of("F"), PDFNumber).asNumber()).toBe(132)
    expect(rectangle(stamp)).toEqual([85, 120, 115, expect.closeTo(240)])
    expect(
      stamp.lookup(PDFName.of("AP"), PDFDict).lookup(PDFName.of("N"))
    ).toBeInstanceOf(PDFStream)

    const widgets = saved.getPage(1).node.Annots()!
    const mark = widgets.lookup(widgets.size() - 1, PDFDict)
    expect(mark.lookup(PDFName.of("Subtype"), PDFName).decodeText()).toBe(
      "Widget"
    )
    expect(rectangle(mark)).toEqual([80, 240, 160, 260])
    const placedSignature = saved
      .getForm()
      .getFields()
      .find((item) => item !== recipient && item.getName() !== "recipient")!
    expect(placedSignature.isReadOnly()).toBe(true)
  } finally {
    vi.restoreAllMocks()
  }
})

function rectangle(annotation: PDFDict) {
  const rect = annotation.lookup(PDFName.of("Rect"), PDFArray)
  return rect.asArray().map((_, i) => rect.lookup(i, PDFNumber).asNumber())
}
