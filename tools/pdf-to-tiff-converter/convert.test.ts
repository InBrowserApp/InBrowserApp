// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest"
import { inflateSync } from "node:zlib"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { convert } from "./convert"

afterEach(() => vi.unstubAllGlobals())
function setup(width = 2, alpha = 255) {
  const cancel = vi.fn(),
    cleanup = vi.fn()
  const render = vi.fn(() => ({ promise: Promise.resolve(), cancel }))
  const pdf = {
    getPage: async () => ({
      getViewport: () => ({ width, height: 1 }),
      cleanup,
      render,
    }),
  } as unknown as PDFDocumentProxy
  vi.stubGlobal("document", {
    createElement: () => ({
      getContext: () => ({
        getImageData: () => ({ data: [10, 20, 30, alpha, 0, 42, 255, 255] }),
      }),
    }),
  })
  return { pdf, cancel, cleanup, render }
}
it("packs RGB pixels in a zlib strip and writes the requested resolution", async () => {
  const { pdf, cleanup } = setup()
  const progress = vi.fn()
  const blob = await convert(
    pdf,
    [2, 3],
    150,
    new AbortController().signal,
    progress
  )
  expect(blob!.type).toBe("image/tiff")
  expect(progress.mock.calls).toEqual([[1], [2]])
  expect(cleanup).toHaveBeenCalledTimes(2)
  const bytes = await blob!.arrayBuffer(),
    view = new DataView(bytes)
  const tags = new Map<number, number>()
  for (let i = 0; i < view.getUint16(8, true); i++) {
    const at = 10 + i * 12
    tags.set(view.getUint16(at, true), view.getUint32(at + 8, true))
  }
  expect(view.getUint32(tags.get(282)!, true)).toBe(150)
  expect([
    ...inflateSync(new Uint8Array(bytes, tags.get(273)!, tags.get(279)!)),
  ]).toEqual([10, 20, 30, 0, 42, 255])
})
it("rejects oversized pages and unavailable canvases", async () => {
  const signal = new AbortController().signal
  const { pdf, render } = setup(8193)
  expect(await convert(pdf, [1], 300, signal, vi.fn())).toBeNull()
  expect(render).not.toHaveBeenCalled()
  await expect(
    convert(setup(2, 0).pdf, [1], 300, signal, vi.fn())
  ).rejects.toThrow("Canvas unavailable")
})
it("cancels an active render and releases page resources", async () => {
  const { pdf, render, cancel, cleanup } = setup()
  const controller = new AbortController()
  render.mockImplementation(() => ({
    promise: Promise.resolve().then(() => controller.abort()),
    cancel,
  }))
  await expect(
    convert(pdf, [1], 300, controller.signal, vi.fn())
  ).rejects.toThrow(/abort/i)
  expect(cancel).toHaveBeenCalled()
  expect(cleanup).toHaveBeenCalled()
})
