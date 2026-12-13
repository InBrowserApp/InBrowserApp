import { expect, it, vi } from "vitest"
import type { PDFPageProxy } from "pdfjs-dist"
import { convert } from "./convert"

const open = vi.hoisted(() => vi.fn())
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument: open }))
vi.mock("pdfjs-dist", () => ({
  AnnotationMode: {},
  OPS: { paintImageXObject: 42 },
}))

function page(str: string, image = false, y = 0) {
  return {
    cleanup: vi.fn(),
    getTextContent: async () => ({
      items: [
        { str: "", height: 0, transform: [1, 0, 0, 1, 0, 0] },
        { type: "tag" },
        { str, dir: "ltr", height: 12, transform: [12, 0, 0, 12, 0, 0] },
      ],
    }),
    getViewport: () => ({ height: 800, convertToViewportPoint: () => [0, y] }),
    getOperatorList: async () => ({ fnArray: image ? [42] : [] }),
  } as unknown as PDFPageProxy
}
it("flags scans, preserves a numeric page without images and releases each page", async () => {
  const pages = [
    page(""),
    page("2", true, 780),
    page("2026", true, 400),
    page("42"),
    page("正文"),
  ]
  const destroy = vi.fn(async () => {})
  open.mockReturnValue({
    promise: Promise.resolve({
      numPages: 5,
      getPage: async (n: number) => pages[n - 1],
    }),
    destroy,
  })
  const progress = vi.fn()
  const result = await convert(
    new File(["pdf"], "book.pdf"),
    new AbortController().signal,
    progress
  )
  expect(result).toEqual({
    pages: ["", "", "2026", "42", "正文"],
    skipped: [1, 2],
  })
  expect(progress).toHaveBeenLastCalledWith(5, 5)
  for (const p of pages) expect(p.cleanup).toHaveBeenCalledOnce()
  expect(destroy).toHaveBeenCalledOnce()
})
it("closes a PDF that was cancelled during text extraction", async () => {
  const controller = new AbortController()
  const first = page("first")
  first.getTextContent = () => {
    controller.abort()
    return new Promise(() => {})
  }
  const destroy = vi.fn(async () => {})
  open.mockReturnValue({
    promise: Promise.resolve({ numPages: 1, getPage: async () => first }),
    destroy,
  })
  await expect(
    convert(new File(["pdf"], "book.pdf"), controller.signal, vi.fn())
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(first.cleanup).toHaveBeenCalledOnce()
  expect(destroy).toHaveBeenCalledOnce()
})
