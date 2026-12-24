import { afterEach, expect, it, vi } from "vitest"
import { orientation } from "exifr"
import { optimizeImage } from "./optimize-image"

vi.mock("exifr", () => ({ orientation: vi.fn() }))
afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

function png(width: number, height: number) {
  const bytes = new Uint8Array(33)
  bytes.set([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82])
  const view = new DataView(bytes.buffer)
  view.setUint32(16, width)
  view.setUint32(20, height)
  return new Blob([bytes], { type: "image/png" })
}

it("skips huge, mislabeled or oriented pictures before bitmap allocation", async () => {
  const create = vi.fn()
  vi.stubGlobal("createImageBitmap", create)
  expect(await optimizeImage(png(10000, 5000), "image/png", "small")).toBeNull()
  expect(await optimizeImage(png(4000, 3000), "image/jpeg", "small")).toBeNull()
  vi.mocked(orientation).mockResolvedValueOnce(6)
  expect(await optimizeImage(png(4000, 3000), "image/png", "high")).toBeNull()
  expect(create).not.toHaveBeenCalled()
})

it("keeps small PNGs, scales larger ones proportionally and releases bitmaps", async () => {
  const close = vi.fn(),
    drawImage = vi.fn()
  const output = new Blob(["png"], { type: "image/png" })
  const bitmap = { width: 2000, height: 1000, close }
  const create = vi.fn(async () => bitmap)
  vi.stubGlobal("createImageBitmap", create)
  vi.stubGlobal(
    "OffscreenCanvas",
    class {
      getContext() {
        return { drawImage }
      }
      async convertToBlob() {
        return output
      }
    }
  )
  vi.mocked(orientation).mockResolvedValue(1)
  const source = png(2000, 1000)
  expect(await optimizeImage(source, "image/png", "high")).toBeNull()
  expect(create).not.toHaveBeenCalled()
  expect(orientation).not.toHaveBeenCalled()
  expect(await optimizeImage(source, "image/png", "small")).toBe(output)
  expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 0, 1280, 640)
  expect(create).toHaveBeenCalledTimes(1)
  expect(close).toHaveBeenCalledTimes(1)
})
