import {
  decodePDFRawStream,
  degrees,
  Duplex,
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFRawStream,
  PDFStream,
  PrintScaling,
  rgb,
} from "pdf-lib"
import { expect, test } from "vitest"

import { buildLayout, defaults, toPoints } from "./layout"
import { openPdf, tilePdf } from "./pdf"
import type { Settings } from "./layout"

async function read(document: PDFDocument) {
  return openPdf(
    new Uint8Array(await document.save({ addDefaultPage: false })).buffer
  )
}

function getStream(page: ReturnType<PDFDocument["getPage"]>) {
  const contents = page.node.Contents() as PDFArray
  return new TextDecoder().decode(
    decodePDFRawStream(contents.lookup(0, PDFStream) as PDFRawStream).decode()
  )
}

test("writes vector sheets with point-accurate clipping, overlap, and a 50 mm test square", async () => {
  const document = await PDFDocument.create()
  const a0 = document.addPage([toPoints(841), toPoints(1189)])
  a0.drawRectangle({
    x: 10,
    y: 20,
    width: 1500,
    height: 2500,
    color: rgb(0, 0, 0),
  })
  document.addPage([100, 120])
  const source = await read(document)
  const layout = buildLayout(source.pages, defaults)
  if ("error" in layout) throw new Error(layout.error)
  const output = await PDFDocument.load(await tilePdf(source, layout, defaults))

  expect(output.getPageCount()).toBe(27)
  for (const page of output.getPages()) {
    expect(page.getWidth()).toBeCloseTo(toPoints(210))
    expect(page.getHeight()).toBeCloseTo(toPoints(297))
  }
  expect(getStream(output.getPage(0))).toContain(`${toPoints(50)} 0 l`)
  expect(output.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
  expect(output.catalog.getOrCreateViewerPreferences().getDuplex()).toBe(
    Duplex.Simplex
  )

  const first = getStream(output.getPage(1))
  const second = getStream(output.getPage(2))
  const secondRow = getStream(output.getPage(6))
  expect(first).toContain("re\nW\nn")
  expect(first).toMatch(/1 0 0 1 .+ cm\n1 0 0 1 0 0 cm/)
  expect(second).toContain(
    `1 0 0 1 ${layout.sheet.inset - layout.sheet.step.width} `
  )
  expect(secondRow).toContain(
    `1 0 0 1 ${layout.sheet.inset} ${layout.sheet.height - layout.sheet.inset + layout.sheet.step.height - source.pages[0]!.height} cm`
  )
  expect(second).toMatch(/\/EmbeddedPdfPage.+ Do/)
  expect(second).toContain("0.5 w")
  expect(secondRow).toContain("0.5 w")
  expect(first).not.toContain("0.5 w")
  expect(getStream(output.getPage(26))).not.toMatch(/\/EmbeddedPdfPage.+ Do/)
})

test("uses visible boxes, quarter-turn rotation and PDF UserUnit", async () => {
  const document = await PDFDocument.create()
  const page = document.addPage([300, 400])
  page.setCropBox(20, 30, 100, 180)
  page.setRotation(degrees(90))
  page.node.set(PDFName.of("UserUnit"), PDFNumber.of(2))
  page.drawLine({ start: { x: 20, y: 30 }, end: { x: 120, y: 210 } })

  const fallback = document.addPage([100, 200])
  fallback.setCropBox(200, 300, 10, 20)
  fallback.setRotation(degrees(-90))
  const inverted = document.addPage([100, 200])
  inverted.setRotation(degrees(180))
  const malformed = document.addPage([100, 200])
  malformed.node.set(PDFName.of("Rotate"), PDFNumber.of(45))

  const source = await read(document)
  expect(source.pages.map(({ width, height }) => [width, height])).toEqual([
    [360, 200],
    [200, 100],
    [100, 200],
    [100, 200],
  ])
  const settings: Settings = {
    ...defaults,
    paper: "custom",
    width: "180.25",
    height: "90.5",
    margin: "0",
    overlap: "0",
    marks: false,
    labels: false,
    calibration: false,
  }
  const layout = buildLayout(source.pages, settings)
  if ("error" in layout) throw new Error(layout.error)
  const output = await PDFDocument.load(await tilePdf(source, layout, settings))
  expect(output.getPageCount()).toBe(4)
  expect(output.getPage(0).getWidth()).toBeCloseTo(toPoints(180.25))
  const artwork = output
    .getPage(0)
    .node.Resources()
    ?.lookup(PDFName.of("XObject"))
  expect(String(artwork)).toMatch(/EmbeddedPdfPage/)
  expect(source.pages[0]?.matrix).toEqual([0, -2, 2, 0, -60, 240])
  expect(source.pages[1]?.box).toEqual({
    left: 0,
    bottom: 0,
    right: 100,
    top: 200,
  })
  expect(source.pages[2]?.matrix).toEqual([-1, 0, 0, -1, 100, 200])
})

test("rejects an empty document", async () => {
  await expect(read(await PDFDocument.create())).rejects.toThrow(
    "empty-document"
  )
})

test("preserves optional layer visibility and page transparency with the shared resource references", async () => {
  const document = await PDFDocument.create()
  const page = document.addPage([100, 120])
  page.drawRectangle({
    x: 12,
    y: 14,
    width: 10,
    height: 20,
    color: rgb(0, 0, 0),
  })
  const { context } = document
  const layer = context.register(context.obj({ Type: "OCG" }))
  document.catalog.set(
    PDFName.of("OCProperties"),
    context.obj({ OCGs: [layer], D: { OFF: [layer] } })
  )
  page.node
    .Resources()!
    .set(PDFName.of("Properties"), context.obj({ PatternSize: layer }))
  page.node.set(
    PDFName.of("Group"),
    context.obj({ S: "Transparency", I: true })
  )

  const source = await read(document)
  const settings = { ...defaults, labels: false, calibration: false }
  const layout = buildLayout(source.pages, settings)
  if ("error" in layout) throw new Error(layout.error)
  const output = await PDFDocument.load(await tilePdf(source, layout, settings))
  const layers = output.catalog.lookup(PDFName.of("OCProperties"), PDFDict)
  const hidden = layers
    .lookup(PDFName.of("D"), PDFDict)
    .lookup(PDFName.of("OFF"), PDFArray)
    .get(0)
  const xObjects = output
    .getPage(0)
    .node.Resources()!
    .lookup(PDFName.of("XObject"), PDFDict)
  const form = xObjects.lookup(xObjects.keys()[0]!, PDFStream)
  const resources = form.dict.lookup(PDFName.of("Resources"), PDFDict)
  expect(
    resources
      .lookup(PDFName.of("Properties"), PDFDict)
      .get(PDFName.of("PatternSize"))
  ).toBe(hidden)
  expect(
    form.dict.lookup(PDFName.of("Group"), PDFDict).get(PDFName.of("S"))
  ).toBe(PDFName.of("Transparency"))
})
