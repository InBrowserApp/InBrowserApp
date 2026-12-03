import { beforeEach, expect, test, vi } from "vitest"
import { openIllustratorPreview } from "./illustrator-preview"

const {
  openReader,
  openPdfDocument,
  getPage,
  getTextContent,
  destroy,
  zoom,
  pdf,
} = vi.hoisted(() => {
  const getTextContent = vi.fn()
  const getPage = vi.fn(async () => ({ getTextContent }))
  return {
    openReader: vi.fn(),
    openPdfDocument: vi.fn(),
    getPage,
    getTextContent,
    destroy: vi.fn().mockResolvedValue(undefined),
    zoom: vi.fn(),
    pdf: { numPages: 1, getPage },
  }
})

vi.mock("@workspace/pdf-reader", () => ({ openReader }))
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument }))

beforeEach(() => {
  vi.clearAllMocks()
  pdf.numPages = 1
  openPdfDocument.mockReturnValue({ promise: Promise.resolve(pdf), destroy })
  openReader.mockResolvedValue({ zoom })
  getTextContent.mockResolvedValue({ items: [{ str: "Artwork" }] })
})

function setup(header = "%PDF-1.7") {
  const file = new File([header], "artwork.ai")
  const controller = new AbortController()
  const onFailure = vi.fn()
  const options = {
    container: document.createElement("div"),
    signal: controller.signal,
    onChange: vi.fn(),
  }
  return {
    controller,
    onFailure,
    options,
    open: () => openIllustratorPreview(file, options, onFailure),
  }
}

test("does not start the PDF engine for a legacy Illustrator file", async () => {
  const { open, onFailure } = setup("%!PS-Adobe-3.0")
  expect(await open()).toBeUndefined()
  expect(onFailure).toHaveBeenCalledWith("noPreview")
  expect(openPdfDocument).not.toHaveBeenCalled()
})

test("recognizes Illustrator's notice-only PDF with its trademark symbols", async () => {
  getTextContent.mockResolvedValue({
    items: [
      { str: "This is an Adobe® Illustrator® File that was" },
      { str: "saved without PDF Content." },
      { str: "Turn on Create PDF" },
      { str: "Compatible File." },
    ],
  })
  const { open, onFailure } = setup()
  expect(await open()).toBeUndefined()
  expect(onFailure).toHaveBeenCalledWith("noPreview")
  expect(openReader).not.toHaveBeenCalled()
})

test("opens artwork even when single-page text extraction fails", async () => {
  getTextContent.mockRejectedValueOnce(new Error("Unreadable text"))
  const { open, controller, onFailure, options } = setup()
  expect(await open()).toEqual({ zoom })
  expect(openReader).toHaveBeenCalledWith(
    expect.objectContaining({ ...options, pdf })
  )
  expect(zoom).toHaveBeenCalledWith("page-fit")
  expect(onFailure).not.toHaveBeenCalled()
  controller.abort()
  expect(destroy).toHaveBeenCalledOnce()
})

test("skips notice detection for a multi-artboard file", async () => {
  pdf.numPages = 10
  const { open } = setup()
  await open()
  expect(getPage).not.toHaveBeenCalled()
  expect(openReader).toHaveBeenCalledOnce()
})
