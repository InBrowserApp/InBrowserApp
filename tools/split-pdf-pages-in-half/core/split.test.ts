import { degrees, PDFDocument } from "pdf-lib"
import { expect, test } from "vitest"
import type { Order } from "./order"
import { split } from "./split"

async function fixture(rotation = 0, offset = 20) {
  const doc = await PDFDocument.create()
  doc.addPage([100, 200])
  const page = doc.addPage([400, 300])
  page.setRotation(degrees(rotation))
  page.setCropBox(offset, 10, 360, 280)
  page.setTrimBox(offset, 10, 360, 280)
  return new File([new Uint8Array(await doc.save())], "spread.pdf")
}
async function boxes(order: Order, rotation = 0, offset = 20) {
  const output = await split({
    file: await fixture(rotation, offset),
    count: 2,
    whole: [0],
    order,
    percent: 25,
  })
  const doc = await PDFDocument.load(await output.arrayBuffer())
  expect(doc.getPageCount()).toBe(3)
  expect(doc.getPage(0).getSize()).toEqual({ width: 100, height: 200 })
  return doc
    .getPages()
    .slice(1)
    .map((page) => {
      expect(page.getRotation().angle).toBe(rotation)
      expect(page.getTrimBox()).toEqual(page.getMediaBox())
      const { x, y, width, height } = page.getCropBox()
      return [x, y, width, height]
    })
}
test("respects an existing crop and reverse reading order", async () => {
  expect(await boxes("right")).toEqual([
    [110, 10, 270, 280],
    [20, 10, 90, 280],
  ])
  expect(await boxes("top")).toEqual([
    [20, 220, 360, 70],
    [20, 10, 360, 210],
  ])
  expect(await boxes("bottom")).toEqual([
    [20, 10, 360, 210],
    [20, 220, 360, 70],
  ])
})
test("uses the displayed orientation and falls back to media for an empty intersection", async () => {
  expect(await boxes("left", 90)).toEqual([
    [20, 10, 360, 70],
    [20, 80, 360, 210],
  ])
  expect(await boxes("left", 180)).toEqual([
    [290, 10, 90, 280],
    [20, 10, 270, 280],
  ])
  expect(await boxes("left", 270)).toEqual([
    [20, 220, 360, 70],
    [20, 10, 360, 210],
  ])
  expect(await boxes("left", 0, 500)).toEqual([
    [0, 0, 100, 300],
    [100, 0, 300, 300],
  ])
})
test("refuses a page count mismatch", async () => {
  await expect(
    split({
      file: await fixture(),
      count: 1,
      whole: [],
      order: "left",
      percent: 50,
    })
  ).rejects.toThrow("Page count")
})
