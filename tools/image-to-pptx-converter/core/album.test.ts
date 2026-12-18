import { test, expect, vi, afterEach } from "vitest"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { prepare } from "./album"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
}))
afterEach(() => {
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

test("limits dimensions, preserves PNG and releases each decoded picture", async () => {
  const cleanup = vi.fn()
  const source = { width: 3840, height: 2160, image: new Image(), cleanup }
  vi.mocked(loadStillPhotoSource).mockResolvedValue(source)
  const ctx = { drawImage: vi.fn(), fillRect: vi.fn() }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  const encode = vi
    .spyOn(HTMLCanvasElement.prototype, "toDataURL")
    .mockImplementation((type) => "data:" + type + ";base64,AA==")
  const png = new File([new Uint8Array([137])], "photo")
  expect(await prepare(png)).toEqual({
    width: 1920,
    height: 1080,
    data: "data:image/png;base64,AA==",
  })
  expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 1920, 1080)
  expect(ctx.drawImage).toHaveBeenCalledWith(source.image, 0, 0, 1920, 1080)
  const fits = vi.mocked(loadStillPhotoSource).mock.calls[0]![2]!
  expect(fits({ width: 8193, height: 1 })).toBe(false)
  expect(fits({ width: 1, height: 8193 })).toBe(false)
  expect(fits({ width: 6000, height: 4001 })).toBe(false)
  source.width = 12
  source.height = 8
  expect(await prepare(new File(["jpeg"], "a.jpg"))).toEqual({
    width: 12,
    height: 8,
    data: "data:image/jpeg;base64,AA==",
  })
  encode.mockReturnValueOnce("data:,")
  await expect(prepare(png)).rejects.toThrow("encode")
  source.height = 9000
  await expect(prepare(png)).rejects.toThrow("too large")
  expect(cleanup).toHaveBeenCalledTimes(4)
  Object.defineProperty(png, "size", { value: 20 * 1024 * 1024 + 1 })
  await expect(prepare(png)).rejects.toThrow("too large")
  expect(loadStillPhotoSource).toHaveBeenCalledTimes(4)
})
