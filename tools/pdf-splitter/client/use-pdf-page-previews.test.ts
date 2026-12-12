// @vitest-environment jsdom
import { renderHook, waitFor, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { usePdfPagePreviews } from "./use-pdf-page-previews"

const { getDocument } = vi.hoisted(() => ({ getDocument: vi.fn() }))
vi.mock("pdfjs-dist", () => ({ getDocument, GlobalWorkerOptions: {} }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("limits previews to the loaded document and releases thumbnails when switching to bookmarks", async () => {
  const destroy = vi.fn()
  const page = {
    cleanup: vi.fn(),
    getViewport: ({ scale }: { scale: number }) => ({
      width: 360 * scale,
      height: 400 * scale,
    }),
    render: vi.fn(() => ({ promise: Promise.resolve() })),
  }
  getDocument.mockReturnValueOnce({
    promise: Promise.resolve({ numPages: 1, getPage: async () => page }),
    destroy,
  })
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:preview")
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    setTransform: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    function (callback) {
      callback(new Blob())
    }
  )
  const file = new File(["pdf"], "guide.pdf")
  const { result, unmount } = renderHook(() => usePdfPagePreviews(file, 4))
  await waitFor(() => expect(result.current[1]?.src).toBe("blob:preview"))
  expect(result.current[1]?.width).toBe(180)
  expect(page.cleanup).toHaveBeenCalled()
  unmount()
  expect(destroy).toHaveBeenCalledOnce()
  expect(revoke).toHaveBeenCalledWith("blob:preview")
})
