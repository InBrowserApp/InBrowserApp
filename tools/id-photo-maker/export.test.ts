import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
import { PDFDocument, PrintScaling } from "pdf-lib"
import { afterEach, expect, it, vi } from "vitest"
import { PAPERS, PHOTO_PRESETS, points, printSheet } from "./core/layout"
import { photoJpeg, sheetJpeg, sheetPdf } from "./export"

const whiteJpeg = Uint8Array.from(
  atob(
    "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AL+AD//Z"
  ),
  (character) => character.charCodeAt(0)
)
const source: LoadedImageSource = {
  image: new Image(),
  width: 200,
  height: 300,
}
const crop = { x: 20, y: 35, width: 175, height: 225 }
const photo = PHOTO_PRESETS["35x45"]
const paper = PAPERS.photo
const copies = printSheet(photo, paper)

afterEach(() => vi.restoreAllMocks())

function stubCanvas(encoded: Blob | null) {
  const context = {
    fillRect: vi.fn(),
    drawImage: vi.fn(),
    strokeRect: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  const blob = vi
    .spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementation(function (this: HTMLCanvasElement, callback) {
      callback(encoded)
    })
  return { blob, context }
}

it("encodes the selected crop at 300 PPI and replaces the canvas JFIF header", async () => {
  const input = new Blob([whiteJpeg], { type: "image/jpeg" })
  const { blob, context } = stubCanvas(input)
  const output = await photoJpeg(source, crop, photo)
  expect(blob.mock.instances[0]).toMatchObject({ width: 413, height: 531 })
  expect(context.drawImage).toHaveBeenCalledWith(
    source.image,
    20,
    35,
    175,
    225,
    0,
    0,
    413,
    531
  )
  const bytes = new Uint8Array(await output.arrayBuffer())
  expect(bytes.slice(13, 18)).toEqual(Uint8Array.of(1, 1, 44, 1, 44))
  expect(bytes.slice(20)).toEqual(whiteJpeg.slice(20))
})

it("encodes the whole paper and adds print density when JFIF is missing", async () => {
  const input = new Blob([whiteJpeg.slice(0, 2), whiteJpeg.slice(20)], {
    type: "image/jpeg",
  })
  const { blob, context } = stubCanvas(input)
  const output = await sheetJpeg(source, crop, paper, copies)
  expect(blob.mock.instances[0]).toMatchObject({ width: 1200, height: 1800 })
  expect(context.drawImage).toHaveBeenCalledTimes(6)
  expect(context.strokeRect).toHaveBeenCalledTimes(6)
  expect(new Uint8Array(await output.arrayBuffer()).slice(20)).toEqual(
    whiteJpeg.slice(20)
  )
})

it("preserves physical paper dimensions in the PDF and embeds a single reusable image", async () => {
  const jpeg = new Blob([whiteJpeg], { type: "image/jpeg" })
  const output = await sheetPdf(jpeg, paper, copies)
  expect(output.type).toBe("application/pdf")
  const pdf = await PDFDocument.load(await output.arrayBuffer())
  expect(pdf.getPageCount()).toBe(1)
  expect(pdf.catalog.getViewerPreferences()?.getPrintScaling()).toBe(
    PrintScaling.None
  )
  const page = pdf.getPage(0)
  expect(page.getSize()).toEqual({
    width: points(paper.width),
    height: points(paper.height),
  })
  expect(
    page.node
      .Resources()
      ?.toString()
      .match(/\/Image-/g)
  ).toHaveLength(6)
})

it("reports unavailable canvas or JPEG rather than downloading the wrong file", async () => {
  const getContext = vi
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(null)
  expect(() => photoJpeg(source, crop, photo)).toThrow("Canvas unavailable")
  getContext.mockRestore()
  const { blob } = stubCanvas(null)
  await expect(photoJpeg(source, crop, photo)).rejects.toThrow(
    "JPEG unavailable"
  )
  blob.mockImplementation((callback) =>
    callback(new Blob([], { type: "image/png" }))
  )
  await expect(photoJpeg(source, crop, photo)).rejects.toThrow(
    "JPEG unavailable"
  )
})
