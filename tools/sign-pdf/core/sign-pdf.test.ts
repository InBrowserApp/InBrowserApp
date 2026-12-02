import { PDFDocument, PDFPage, degrees } from "pdf-lib"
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

test("stamps the rotated crop coordinates and reuses the image without rewriting form appearances", async () => {
  const input = await PDFDocument.create()
  input.setTitle("Original contract")
  const original = input.addPage([400, 520])
  original.setCropBox(10, 20, 300, 400)
  original.setRotation(degrees(90))
  const second = input.addPage([400, 520])
  const field = input.getForm().createTextField("recipient")
  field.addToPage(second)
  field.setText("Ada")
  const source = await input.save()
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
  const draw = vi.spyOn(PDFPage.prototype, "drawImage")
  const embed = vi.spyOn(PDFDocument.prototype, "embedPng")
  try {
    const result = await signPdf(new Uint8Array(source).buffer, placements)
    const saved = await PDFDocument.load(result)
    expect(saved.getTitle()).toBe("Original contract")
    expect(saved.getPageCount()).toBe(2)
    expect(saved.getForm().getTextField("recipient").getText()).toBe("Ada")
    expect(saved.getPage(0).getCropBox()).toEqual(original.getCropBox())
    expect(saved.getPage(0).getRotation()).toEqual(degrees(90))
    expect(embed).toHaveBeenCalledOnce()
    expect(draw).toHaveBeenNthCalledWith(1, expect.anything(), {
      x: 115,
      y: 120,
      width: expect.closeTo(120),
      height: expect.closeTo(30),
      rotate: degrees(90),
    })
    expect(draw).toHaveBeenNthCalledWith(2, expect.anything(), {
      x: 80,
      y: 240,
      width: 80,
      height: 20,
      rotate: degrees(0),
    })
  } finally {
    vi.restoreAllMocks()
  }
})
