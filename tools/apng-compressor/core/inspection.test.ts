import { expect, it, vi } from "vitest"
import { inspectApng } from "./inspection"

const { readAnimation, createFrameRenderer } = vi.hoisted(() => ({
  readAnimation: vi.fn(),
  createFrameRenderer: vi.fn(),
}))
vi.mock("@workspace/raster-image/animation-frames", () => ({
  readAnimation,
  createFrameRenderer,
}))

function inspect(pixels: number[][]) {
  const poster = new Blob()
  const convertToBlob = vi.fn().mockResolvedValue(poster)
  const input = { width: 2, height: 1, plays: 2, count: pixels.length }
  readAnimation.mockResolvedValue(input)
  createFrameRenderer.mockReturnValue({
    width: 2,
    height: 1,
    async visitFrames(
      visit: (context: unknown, frame: unknown) => Promise<void>
    ) {
      for (const data of pixels) {
        await visit(
          {
            canvas: { convertToBlob },
            getImageData: () => ({ data: Uint8ClampedArray.from(data) }),
          },
          { delay: 250 }
        )
      }
    },
  })
  const bytes = new Uint8Array(26)
  bytes[25] = 6
  return { poster, convertToBlob, result: inspectApng(bytes.buffer) }
}

it("checks the composited canvas, produces the first frame once, and sums delays", async () => {
  const { result, poster, convertToBlob } = inspect([
    [12, 3, 4, 255, 0, 0, 0, 0],
    [12, 3, 4, 128, 0, 0, 0, 0],
    [12, 3, 4, 255, 44, 44, 44, 255],
    [12, 3, 4, 255, 0, 0, 0, 0],
  ])
  expect(await result).toEqual({
    width: 2,
    height: 1,
    count: 4,
    plays: 2,
    seconds: 1,
    colorType: 6,
    transparent: false,
    moves: true,
    poster,
  })
  expect(convertToBlob).toHaveBeenCalledTimes(1)
})

it("distinguishes transparent identical frames from real motion", async () => {
  const sample = [12, 3, 4, 255, 0, 0, 0, 0]
  const { result } = inspect([sample, sample])
  expect(await result).toMatchObject({ transparent: true, moves: false })
})

it("reports the metadata and absence of motion in a one-frame APNG", async () => {
  const { result } = inspect([[0, 0, 0, 0]])
  expect(await result).toMatchObject({ count: 1, moves: false })
})
