import { expect, test, vi } from "vitest"
import { renderVideoClip } from "@workspace/raster-image/video-clip"
import { convertVideo } from "./convert"

vi.mock("@workspace/raster-image/video-clip", () => ({
  renderVideoClip: vi.fn(),
}))
const plan = {
  width: 1,
  height: 1,
  duration: 100,
  frames: [{ time: 0, delay: 100 }],
}

test("rejects a canvas falling back to PNG instead of downloading a mislabeled WebP", async () => {
  vi.mocked(renderVideoClip).mockImplementationOnce(
    async (_url, _plan, _signal, _progress, add) => {
      const canvas = document.createElement("canvas")
      canvas.toBlob = (callback) =>
        callback(new Blob([], { type: "image/png" }))
      await add({ canvas } as CanvasRenderingContext2D, 100)
      return new Blob()
    }
  )
  await expect(
    convertVideo("blob:clip", plan, new AbortController().signal, vi.fn())
  ).rejects.toThrow("WebP encoding unavailable")
})

test("packs canvas frames without their metadata and retains odd chunk padding", async () => {
  const poster = new Blob()
  const bytes = new Uint8Array(32)
  bytes.set(new TextEncoder().encode("ICCP"), 12)
  bytes.set(new TextEncoder().encode("VP8 "), 20)
  bytes[24] = 3
  bytes.set([1, 2, 3, 0], 28)
  vi.mocked(renderVideoClip).mockImplementationOnce(
    async (_url, _plan, _signal, _progress, add) => {
      const canvas = document.createElement("canvas")
      canvas.toBlob = (callback) =>
        callback(new Blob([bytes], { type: "image/webp" }))
      for (const ms of [83, 94])
        await add({ canvas } as CanvasRenderingContext2D, ms)
      return poster
    }
  )
  const result = await convertVideo(
    "blob:clip",
    {
      ...plan,
      duration: 177,
      frames: [
        { time: 0, delay: 83 },
        { time: 0.083, delay: 94 },
      ],
    },
    new AbortController().signal,
    vi.fn()
  )
  expect(result.poster).toBe(poster)
  const buffer = await result.animation.arrayBuffer()
  const view = new DataView(buffer)
  expect(view.getUint16(64, true) + view.getUint16(100, true)).toBe(177)
  expect(new Uint8Array(buffer, 68, 12)).toEqual(bytes.slice(20))
  expect(new Uint8Array(buffer, 104, 12)).toEqual(bytes.slice(20))
})
