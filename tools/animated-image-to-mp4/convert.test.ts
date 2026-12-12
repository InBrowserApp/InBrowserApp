import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { convert } from "./convert"

const mocks = vi.hoisted(() => ({
  read: vi.fn(),
  detect: vi.fn(),
  renderer: vi.fn(),
  canEncode: vi.fn(),
  add: vi.fn(),
  close: vi.fn(),
  cancel: vi.fn(),
  finalize: vi.fn(),
  context: { fillStyle: "", fillRect: vi.fn(), drawImage: vi.fn() },
  release: vi.fn(),
}))
vi.mock("@workspace/raster-image/animation-conversion", () => ({
  detectAnimationFormat: mocks.detect,
}))
vi.mock("@workspace/raster-image/animation-frames", () => ({
  readAnimation: mocks.read,
  createFrameRenderer: mocks.renderer,
  canvasContext: () => mocks.context,
}))
vi.mock("mediabunny", () => ({
  canEncodeVideo: mocks.canEncode,
  QUALITY_HIGH: "high",
  BufferTarget: class {
    buffer = new ArrayBuffer(5)
  },
  Mp4OutputFormat: class {},
  CanvasSource: class {
    add = mocks.add
    close = mocks.close
  },
  Output: class {
    start = vi.fn()
    cancel = mocks.cancel
    finalize = mocks.finalize
    addVideoTrack = vi.fn()
  },
}))

const file = new File(["bytes"], "clip.png")
const settings = { background: "#fff0cc", plays: 2 }
const animation = {
  width: 101,
  height: 55,
  orientation: 6,
  count: 3,
  close: mocks.release,
}
const poster = new Blob(["image"])
const canvas = { convertToBlob: () => poster }
beforeEach(() => {
  vi.stubGlobal("OffscreenCanvas", class {})
  mocks.read.mockResolvedValue(animation)
  mocks.detect.mockResolvedValue("apng")
  mocks.canEncode.mockResolvedValue(true)
  mocks.cancel.mockResolvedValue(undefined)
  mocks.renderer.mockImplementation(() => ({
    width: 55,
    height: 101,
    context: { canvas },
    async visitFrames(
      visit: (ctx: unknown, frame: unknown, index: number) => Promise<unknown>
    ) {
      const frames = [
        { delay: 250 },
        { delay: 4, storedDelay: 0 },
        { delay: 0.02 },
      ]
      for (const [i, frame] of frames.entries())
        if ((await visit({ canvas }, frame, i)) === false) break
    },
  }))
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
test("probes the even output dimensions and labels the original poster separately", async () => {
  expect(await convert({ file }, vi.fn())).toEqual({
    kind: "info",
    width: 55,
    height: 101,
    count: 3,
    format: "apng",
    poster,
  })
  expect(mocks.canEncode).toHaveBeenCalledWith("avc", {
    width: 56,
    height: 102,
    quality: "high",
  })
  expect(mocks.release).toHaveBeenCalledOnce()
})
test("composites each frame with exact timestamps, including the loop boundary", async () => {
  const progress = vi.fn()
  const result = await convert({ file, settings }, progress)
  expect(result).toMatchObject({
    kind: "done",
    video: { type: "video/mp4", size: 5 },
    width: 56,
    height: 102,
    duration: 0.702,
  })
  expect(mocks.renderer).toHaveBeenCalledTimes(2)
  expect(mocks.context.fillStyle).toBe(settings.background)
  expect(mocks.context.fillRect).toHaveBeenCalledWith(0, 0, 56, 102)
  expect(mocks.context.drawImage).toHaveBeenCalledTimes(6)
  expect(mocks.add.mock.calls).toEqual([
    [0, 0.25],
    [0.25, 0.1],
    [0.35, 0.001],
    [0.351, 0.25],
    [0.601, 0.1],
    [0.701, 0.001],
  ])
  expect(progress).toHaveBeenCalledTimes(6)
  expect(mocks.close).toHaveBeenCalledOnce()
  expect(mocks.finalize).toHaveBeenCalledOnce()
  expect(mocks.release).toHaveBeenCalledOnce()
})
test("handles unsupported containers, static images and unavailable encoders", async () => {
  mocks.detect.mockResolvedValueOnce(undefined).mockResolvedValueOnce("avif")
  mocks.read.mockResolvedValueOnce({ ...animation, count: 1 })
  for (let i = 0; i < 3; i++)
    expect(await convert({ file }, vi.fn())).toEqual({
      kind: "error",
      message: "invalid",
    })
  mocks.read.mockResolvedValueOnce({ ...animation, orientation: 1 })
  mocks.canEncode.mockRejectedValueOnce(new Error())
  expect(await convert({ file }, vi.fn())).toEqual({
    kind: "error",
    message: "unsupported",
  })
  expect(mocks.canEncode).toHaveBeenCalledWith("avc", {
    width: 102,
    height: 56,
    quality: "high",
  })
  expect(mocks.renderer).not.toHaveBeenCalled()
})
test("cancels the muxer and releases decoded data when encoding fails", async () => {
  mocks.add.mockRejectedValueOnce(new Error("encoder"))
  await expect(convert({ file, settings }, vi.fn())).rejects.toThrow("encoder")
  expect(mocks.cancel).toHaveBeenCalledOnce()
  expect(mocks.release).toHaveBeenCalledOnce()
})
