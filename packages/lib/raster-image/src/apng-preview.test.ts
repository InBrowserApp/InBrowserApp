import { expect, it, vi } from "vitest"
import { readApngPreview } from "./apng-preview"

const { readAnimation, createFrameRenderer } = vi.hoisted(() => ({
  readAnimation: vi.fn(),
  createFrameRenderer: vi.fn(),
}))
vi.mock("./animation-conversion/frames", () => ({
  readAnimation,
  createFrameRenderer,
}))

it("keeps the first displayed frame as the poster and reads the animation metadata", async () => {
  const poster = new Blob()
  const animation = { width: 20, height: 16, plays: 3, count: 2 }
  const context = {
    canvas: { convertToBlob: vi.fn().mockResolvedValue(poster) },
  }
  readAnimation.mockResolvedValue(animation)
  createFrameRenderer.mockReturnValue({
    async visitFrames(
      visit: (context: unknown, frame: unknown, index: number) => Promise<void>
    ) {
      await visit(context, { delay: 250 }, 0)
      await visit(context, { delay: 750 }, 1)
    },
  })
  const bytes = new Uint8Array(26)
  bytes[25] = 6
  const onFrame = vi.fn()
  expect(await readApngPreview(bytes.buffer, onFrame)).toEqual({
    ...animation,
    seconds: 1,
    colorType: 6,
    poster,
  })
  expect(context.canvas.convertToBlob).toHaveBeenCalledTimes(1)
  expect(onFrame.mock.calls).toEqual([[context], [context]])
})
