import type { PDFDocumentProxy } from "pdfjs-dist"
import { afterEach, expect, test, vi } from "vitest"
import { openPdf, readPage } from "./pdf"

const mocks = vi.hoisted(() => ({ open: vi.fn(), render: vi.fn() }))
vi.mock("@workspace/pdf-reader/document", () => ({
  openPdfDocument: mocks.open,
}))
vi.mock("@workspace/pdf-reader/conversion", () => ({
  renderPdfScan: mocks.render,
}))

afterEach(() => vi.resetAllMocks())

test("opens the local file and tears down the PDF reader", async () => {
  const document = { numPages: 1 }
  const destroy = vi.fn(async () => {})
  const lifetime = new AbortController()
  mocks.open.mockReturnValue({ promise: Promise.resolve(document), destroy })
  const file = new File(["pdf"], "example.pdf")
  expect(await openPdf(file, lifetime.signal)).toBe(document)
  expect(mocks.open).toHaveBeenCalledWith(new TextEncoder().encode("pdf"))
  lifetime.abort()
  expect(destroy).toHaveBeenCalledOnce()
  await expect(openPdf(file, lifetime.signal)).rejects.toMatchObject({
    name: "AbortError",
  })
})

test("disposes a reader that could not open a file", async () => {
  const destroy = vi.fn(async () => {})
  const lifetime = new AbortController()
  mocks.open.mockReturnValue({
    promise: Promise.reject(new Error("bad file")),
    destroy,
  })
  await expect(
    openPdf(new File([], "file.pdf"), lifetime.signal)
  ).rejects.toThrow("bad file")
  lifetime.abort()
  expect(destroy).toHaveBeenCalledOnce()
})

test("uses the rendered viewport to position PDF text and releases the page", async () => {
  const cleanup = vi.fn()
  const page = {
    cleanup,
    getTextContent: vi.fn(async () => ({
      items: [
        { str: "12", width: 16, height: 10, transform: [1, 0, 0, 1, 40, 70] },
      ],
    })),
  }
  const pdf = {
    getPage: vi.fn(async () => page),
  } as unknown as PDFDocumentProxy
  mocks.render.mockResolvedValue({
    width: 100,
    height: 100,
    convertToViewportPoint: (x: number, y: number) => [x, 100 - y],
  })
  const result = await readPage(pdf, 2, new AbortController().signal)
  expect(result.boxes).toEqual([
    { text: "12", left: 40, right: expect.closeTo(56), y: 25, height: 10 },
  ])
  expect(cleanup).toHaveBeenCalledOnce()
})
