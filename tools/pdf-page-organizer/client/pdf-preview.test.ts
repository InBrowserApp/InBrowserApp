import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import { renderPdfPagePreviews } from "./pdf-preview"

const { getDocument } = vi.hoisted(() => ({ getDocument: vi.fn() }))
vi.mock("pdfjs-dist", () => ({
  GlobalWorkerOptions: {},
  getDocument,
}))

beforeEach(() => {
  getDocument.mockReset()
})
afterEach(() => vi.restoreAllMocks())

const file = () => new File(["pdf"], "document.pdf")
const readablePixels = {
  getImageData: () => ({ data: new Uint8ClampedArray([0, 0, 0, 255]) }),
}

test("renders a preview and releases its PDF.js loading task", async () => {
  const page = {
    getViewport: () => ({ width: 200, height: 100 }),
    render: vi.fn(() => ({ promise: Promise.resolve() })),
    cleanup: vi.fn(),
  }
  const task = {
    promise: Promise.resolve({ numPages: 1, getPage: async () => page }),
    destroy: vi.fn(),
  }
  getDocument.mockReturnValue(task)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
    ...readablePixels,
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/jpeg;base64,preview"
  )

  expect(await renderPdfPagePreviews(file())).toEqual([
    {
      dataUrl: "data:image/jpeg;base64,preview",
      height: 100,
      likelyBlank: false,
      pageNumber: 1,
      width: 200,
    },
  ])
  expect(page.cleanup).toHaveBeenCalledOnce()
  expect(task.destroy).toHaveBeenCalledOnce()
})

test("releases the loading task when PDF parsing fails", async () => {
  const task = {
    promise: Promise.reject(new Error("Invalid PDF")),
    destroy: vi.fn(),
  }
  getDocument.mockReturnValue(task)

  await expect(renderPdfPagePreviews(file())).rejects.toThrow("Invalid PDF")
  expect(task.destroy).toHaveBeenCalledOnce()
})

test("releases the loading task once when preview rendering is canceled", async () => {
  const controller = new AbortController()
  const task = {
    promise: Promise.resolve({ numPages: 1 }),
    destroy: vi.fn(),
  }
  getDocument.mockImplementation(() => {
    controller.abort()
    return task
  })

  await expect(
    renderPdfPagePreviews(file(), controller.signal)
  ).rejects.toThrow("Rendering aborted")
  expect(task.destroy).toHaveBeenCalledOnce()
})

describe("renderPdfPagePreviews", () => {
  test("renders unrotated source pixels so the organizer applies rotation exactly once", async () => {
    const getViewport = vi.fn(({ scale, rotation }) => ({
      width: (rotation === 0 ? 300 : 420) * scale,
      height: (rotation === 0 ? 420 : 300) * scale,
    }))
    const cleanup = vi.fn()
    const render = vi.fn(() => ({ promise: Promise.resolve() }))
    const destroy = vi.fn()
    getDocument.mockReturnValue({
      destroy,
      promise: Promise.resolve({
        numPages: 1,
        getPage: vi.fn().mockResolvedValue({ getViewport, cleanup, render }),
      }),
    })
    const context = { fillStyle: "", fillRect: vi.fn(), ...readablePixels }
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      context as unknown as CanvasRenderingContext2D
    )
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
      "data:image/jpeg;base64,test"
    )

    const previews = await renderPdfPagePreviews(
      new File(["pdf"], "rotated.pdf")
    )

    expect(
      getViewport.mock.calls.every(([options]) => options.rotation === 0)
    ).toBe(true)
    expect(previews).toEqual([
      {
        dataUrl: "data:image/jpeg;base64,test",
        width: 214,
        height: 300,
        likelyBlank: false,
        pageNumber: 1,
      },
    ])
    expect(render).toHaveBeenCalledOnce()
    expect(cleanup).toHaveBeenCalledOnce()
    expect(destroy).toHaveBeenCalledOnce()
  })
})

test("only suggests white-looking pages when their text and annotation data is available and empty", async () => {
  const canvas = vi.spyOn(HTMLCanvasElement.prototype, "getContext")
  canvas.mockReturnValue({
    fillRect: vi.fn(),
    getImageData: () => ({ data: new Uint8ClampedArray([248, 249, 249, 255]) }),
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/jpeg;base64,preview"
  )
  const page = {
    getViewport: () => ({ width: 200, height: 100 }),
    render: () => ({ promise: Promise.resolve() }),
    cleanup: vi.fn(),
  }
  const getAnnotations = vi
    .fn()
    .mockResolvedValueOnce([])
    .mockResolvedValueOnce([])
    .mockResolvedValueOnce([{ subtype: "Link" }])
    .mockRejectedValueOnce(new Error("Read failed"))
  const getTextContent = vi
    .fn()
    .mockResolvedValueOnce({
      items: [{ type: "beginMarkedContent" }, { str: "   " }],
    })
    .mockResolvedValueOnce({ items: [{ str: "Faint page number" }] })
    .mockResolvedValue({ items: [] })
  const loading = {
    promise: Promise.resolve({
      numPages: 4,
      getPage: async () => ({ ...page, getAnnotations, getTextContent }),
    }),
    destroy: vi.fn(),
  }
  getDocument.mockReturnValue(loading)

  const previews = await renderPdfPagePreviews(file())
  expect(previews.map((preview) => preview.likelyBlank)).toEqual([
    true,
    false,
    false,
    false,
  ])
  expect(getAnnotations).toHaveBeenCalledWith({ intent: "any" })
  expect(page.cleanup).toHaveBeenCalledTimes(4)
  expect(loading.destroy).toHaveBeenCalledOnce()
})
