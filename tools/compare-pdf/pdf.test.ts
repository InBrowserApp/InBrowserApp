import type { PDFDocumentProxy } from "pdfjs-dist"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { compareDocuments, readPair } from "./pdf"
import type { PagePair } from "./types"

const { openPdfDocument } = vi.hoisted(() => ({ openPdfDocument: vi.fn() }))
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument }))

const pixels = (gray: number) => ({
  data: new Uint8ClampedArray([gray, gray, gray, 255]),
})
const getImageData = vi.fn()
const putImageData = vi.fn()

function documentOf(...texts: string[]) {
  const pages = texts.map((text) => ({
    getViewport: ({ scale }: { scale: number }) => ({
      width: 120 * scale,
      height: 180 * scale,
      convertToViewportPoint: (x: number, y: number) => [
        x * scale,
        (180 - y) * scale,
      ],
    }),
    getTextContent: vi.fn(async () => ({
      items: [
        {
          str: text,
          dir: "ltr",
          width: 70,
          height: 12,
          transform: [10, 0, 0, 12, 20, 95],
        },
      ],
    })),
    render: vi.fn(() => ({ promise: Promise.resolve(), cancel: vi.fn() })),
    cleanup: vi.fn(),
  }))
  const pdf = {
    numPages: pages.length,
    getPage: vi.fn(async (index: number) => pages[index - 1]!),
  } as unknown as PDFDocumentProxy
  return { pdf, pages }
}

beforeEach(() => {
  getImageData.mockReturnValue(pixels(255))
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData,
    putImageData,
    createImageData: () => pixels(255),
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
})

afterEach(() => {
  vi.resetAllMocks()
  vi.restoreAllMocks()
})

const files: [File, File] = [
  new File(["old"], "old.pdf"),
  new File(["new"], "new.pdf"),
]

test("scans both files, reports progress and releases both readers on abort", async () => {
  const before = documentOf("Opening page", "Amount 40")
  const after = documentOf("Opening page", "Amount 70", "Appendix")
  const destroy = vi.fn(async () => {})
  openPdfDocument.mockReturnValueOnce({
    promise: Promise.resolve(before.pdf),
    destroy,
  })
  openPdfDocument.mockReturnValueOnce({
    promise: Promise.resolve(after.pdf),
    destroy,
  })
  const lifetime = new AbortController()
  const progress = vi.fn()
  const result = await compareDocuments(files, lifetime.signal, progress)
  expect(result.pairs.map(({ status }) => status)).toEqual([
    "same",
    "changed",
    "added",
  ])
  expect(progress).toHaveBeenNthCalledWith(1, 0, 5)
  expect(progress).toHaveBeenLastCalledWith(5, 5)
  expect(before.pages[0]!.cleanup).toHaveBeenCalledOnce()
  lifetime.abort()
  expect(destroy).toHaveBeenCalledTimes(2)
  await expect(
    compareDocuments(files, lifetime.signal, progress)
  ).rejects.toMatchObject({ name: "AbortError" })
})

test("requires pages in both documents before comparing", async () => {
  const destroy = vi.fn(async () => {})
  openPdfDocument.mockReturnValueOnce({
    promise: Promise.resolve(documentOf("One").pdf),
    destroy,
  })
  openPdfDocument.mockReturnValueOnce({
    promise: Promise.resolve(documentOf().pdf),
    destroy,
  })
  const lifetime = new AbortController()
  await expect(
    compareDocuments(files, lifetime.signal, vi.fn())
  ).rejects.toThrow("Expected two PDFs with pages")
  lifetime.abort()
})

test("renders paired pages, detects visual changes and displays a page in a one-sided pair", async () => {
  const original = documentOf("Amount 80")
  const revised = documentOf("Amount 95")
  const session = { original: original.pdf, revised: revised.pdf, pairs: [] }
  const pair: PagePair = { original: 1, revised: 1, status: "changed" }
  const lifetime = new AbortController()
  const equalPixels = await readPair(session, pair, lifetime.signal)
  expect(equalPixels.original?.text).toBe("Amount 80")
  expect(equalPixels.revised?.text).toBe("Amount 95")
  expect(equalPixels.mask).toBeUndefined()
  getImageData.mockReturnValueOnce(pixels(255)).mockReturnValueOnce(pixels(20))
  const changed = await readPair(session, pair, lifetime.signal)
  expect(changed.mask).toBeInstanceOf(HTMLCanvasElement)
  expect(putImageData).toHaveBeenCalledOnce()
  const added = await readPair(
    session,
    { original: undefined, revised: 1, status: "added" },
    lifetime.signal
  )
  expect(added.mask).toBe(added.revised?.image)
  const removed = await readPair(
    session,
    { original: 1, revised: undefined, status: "removed" },
    lifetime.signal
  )
  expect(removed.mask).toBe(removed.original?.image)
})
