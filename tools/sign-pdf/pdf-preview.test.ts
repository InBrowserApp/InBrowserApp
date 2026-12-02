import { afterEach, expect, test, vi } from "vitest"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openDocument, renderPage } from "./pdf-preview"

const { openPdfDocument } = vi.hoisted(() => ({ openPdfDocument: vi.fn() }))
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument }))

afterEach(() => vi.resetAllMocks())

test("opens a readable PDF and disposes it on abort", async () => {
  const pdf = { numPages: 2, getPermissions: vi.fn(async () => null) }
  const destroy = vi.fn(async () => {})
  const lifetime = new AbortController()
  openPdfDocument.mockReturnValue({ promise: Promise.resolve(pdf), destroy })
  const file = new File(["file"], "input.pdf")
  expect(await openDocument(file, lifetime.signal)).toBe(pdf)
  expect(openPdfDocument).toHaveBeenCalledWith(new TextEncoder().encode("file"))
  lifetime.abort()
  expect(destroy).toHaveBeenCalledOnce()
  await expect(openDocument(file, lifetime.signal)).rejects.toMatchObject({
    name: "AbortError",
  })
  expect(openPdfDocument).toHaveBeenCalledOnce()
})

test.each([
  { numPages: 0, permissions: null },
  { numPages: 2, permissions: [4] },
])(
  "releases the reader for unusable documents %#",
  async ({ numPages, permissions }) => {
    const destroy = vi.fn(async () => {})
    const pdf = { numPages, getPermissions: vi.fn(async () => permissions) }
    const lifetime = new AbortController()
    openPdfDocument.mockReturnValue({ promise: Promise.resolve(pdf), destroy })
    await expect(
      openDocument(new File([], "input.pdf"), lifetime.signal)
    ).rejects.toThrow("Expected an unencrypted PDF with pages")
    lifetime.abort()
    expect(destroy).toHaveBeenCalledOnce()
  }
)

test("renders a bounded canvas and gives back the exact page viewport", async () => {
  const view = { width: 8000, height: 4000 }
  const cancel = vi.fn()
  const page = {
    getViewport: vi.fn(() => view),
    cleanup: vi.fn(),
    render: vi.fn(() => ({ promise: Promise.resolve(), cancel })),
  }
  const pdf = {
    getPage: vi.fn(async () => page),
  } as unknown as PDFDocumentProxy
  const lifetime = new AbortController()
  const result = await renderPage(pdf, 2, lifetime.signal)
  expect(result.view).toBe(view)
  expect(result.canvas.width).toBe(1600)
  expect(result.canvas.height).toBe(800)
  expect(page.render).toHaveBeenCalledWith({
    canvas: result.canvas,
    viewport: view,
    transform: [0.2, 0, 0, 0.2, 0, 0],
  })
  expect(page.cleanup).toHaveBeenCalledOnce()
  lifetime.abort()
  expect(cancel).not.toHaveBeenCalled()
})

test("cancels an in-progress render and cleans up the page", async () => {
  const lifetime = new AbortController()
  let notifyStarted!: () => void
  const started = new Promise<void>((resolve) => {
    notifyStarted = resolve
  })
  let rejectRender!: (error: Error) => void
  const rendered = new Promise<void>((_, reject) => {
    rejectRender = reject
  })
  const cancel = vi.fn(() => rejectRender(new Error("cancelled")))
  const cleanup = vi.fn()
  const pdf = {
    getPage: async () => ({
      getViewport: () => ({ width: 400, height: 700 }),
      render: () => {
        notifyStarted()
        return { promise: rendered, cancel }
      },
      cleanup,
    }),
  } as unknown as PDFDocumentProxy
  const result = renderPage(pdf, 1, lifetime.signal)
  await started
  lifetime.abort()
  await expect(result).rejects.toThrow("cancelled")
  expect(cancel).toHaveBeenCalledOnce()
  expect(cleanup).toHaveBeenCalledOnce()
})
