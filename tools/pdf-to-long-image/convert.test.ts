// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { convert } from "./convert"
afterEach(() => vi.unstubAllGlobals())
function setup(ratios: number[]) {
  const cleanup = vi.fn(),
    cancel = vi.fn(),
    drawImage = vi.fn()
  const render = vi.fn(() => ({ promise: Promise.resolve(), cancel }))
  const pdf = {
    getPage: async (n: number) => ({
      getViewport: () => ({ width: 1, height: ratios[n - 1] }),
      render,
      cleanup,
    }),
  } as unknown as PDFDocumentProxy
  const toBlob = vi.fn((done: BlobCallback, type: string) =>
    done(new Blob(["ok"], { type }))
  )
  vi.stubGlobal("document", {
    createElement: () => ({ getContext: () => ({ drawImage }), toBlob }),
  })
  return { pdf, render, cleanup, cancel, drawImage, toBlob }
}
it("joins pages at the exact cumulative offsets with no overlap", async () => {
  const { pdf, cleanup, drawImage } = setup([1.25, 2, 0.8])
  const progress = vi.fn()
  const out = await convert(
    pdf,
    [1, 3],
    1080,
    "PNG",
    new AbortController().signal,
    progress
  )
  expect(out).toMatchObject({ width: 1080, height: 2214 })
  expect(out!.file.type).toBe("image/png")
  expect(drawImage.mock.calls.map(([, x, y]) => [x, y])).toEqual([
    [0, 0],
    [0, 1350],
  ])
  expect(progress.mock.calls).toEqual([[1], [2]])
  expect(cleanup).toHaveBeenCalledTimes(2)
})
it("fits the largest safe integer width or rejects an unreadably tall image", async () => {
  const { pdf } = setup([16, 32, 60])
  const signal = new AbortController().signal
  const out = await convert(pdf, [1], 1920, "JPG", signal, vi.fn())
  expect(out).toMatchObject({ width: 1000, height: 16000 })
  expect(out!.file.type).toBe("image/jpeg")
  expect(await convert(pdf, [2], 1080, "PNG", signal, vi.fn())).toMatchObject({
    width: 512,
    height: 16384,
  })
  expect(await convert(pdf, [3], 1080, "PNG", signal, vi.fn())).toBeNull()
})
it("cancels a render and releases the page", async () => {
  const { pdf, render, cancel, cleanup } = setup([1])
  const c = new AbortController()
  render.mockImplementation(() => ({
    cancel,
    promise: Promise.resolve().then(() => c.abort()),
  }))
  await expect(
    convert(pdf, [1], 640, "PNG", c.signal, vi.fn())
  ).rejects.toThrow(/abort/i)
  expect(cancel).toHaveBeenCalledOnce()
  expect(cleanup).toHaveBeenCalledOnce()
})
it("rejects failed or mismatched encodings", async () => {
  const { pdf, toBlob } = setup([1])
  for (const value of [null, new Blob()]) {
    toBlob.mockImplementationOnce((done) => done(value))
    await expect(
      convert(pdf, [1], 640, "JPG", new AbortController().signal, vi.fn())
    ).rejects.toThrow("encoding")
  }
})
