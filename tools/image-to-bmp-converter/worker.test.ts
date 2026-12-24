import { afterEach, beforeEach, expect, test, vi } from "vitest"
import type { Request } from "./worker"

const load = vi.hoisted(() => vi.fn())
vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: load,
}))
const postMessage = vi.fn()
const file = new File(["example"], "test.png")
const source = { image: {}, width: 1, height: 1, cleanup: vi.fn() }
const ctx = {
  createLinearGradient: () => ({ addColorStop: vi.fn() }),
  fillRect: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  drawImage: vi.fn(),
  getImageData: vi.fn(),
}
beforeEach(async () => {
  vi.resetModules()
  vi.stubGlobal("self", { postMessage })
  vi.stubGlobal(
    "OffscreenCanvas",
    class {
      getContext() {
        return ctx
      }
    }
  )
  vi.stubGlobal("Path2D", class {})
  ctx.getImageData.mockImplementation((_x, _y, w, h) => ({
    data: new Uint8ClampedArray(w * h * 4).fill(255),
  }))
  await import("./worker")
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
async function convert(input?: File) {
  await self.onmessage?.(
    new MessageEvent<Request>("message", {
      data: { file: input, depth: 24, threshold: 128 },
    })
  )
  return postMessage.mock.lastCall![0]
}
test("rejects invalid and oversized files before allocating a canvas", async () => {
  expect(await convert({ size: 64 * 1024 ** 2 + 1 } as File)).toBe("failed")
  expect(load).not.toHaveBeenCalled()
  load
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ ...source, width: 8193 })
  expect(await convert(file)).toBe("failed")
  expect(await convert(file)).toBe("failed")
  expect(source.cleanup).toHaveBeenCalledOnce()
  expect(ctx.drawImage).not.toHaveBeenCalled()
})
test("paints an opaque background first and frees decoded images on failure", async () => {
  load.mockResolvedValue(source)
  expect(await convert(file)).toMatchObject({
    width: 1,
    height: 1,
    blob: { type: "image/bmp", size: 58 },
  })
  expect(ctx.fillRect).toHaveBeenCalledBefore(ctx.drawImage)
  ctx.getImageData.mockReturnValueOnce({ data: new Uint8ClampedArray(4) })
  expect(await convert(file)).toBe("saveError")
  expect(source.cleanup).toHaveBeenCalledTimes(2)
})
test("makes the sample without reading a file", async () => {
  expect(await convert()).toMatchObject({
    width: 960,
    height: 540,
    blob: { size: 1555254 },
  })
  expect(load).not.toHaveBeenCalled()
})
