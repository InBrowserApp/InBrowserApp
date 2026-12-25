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
