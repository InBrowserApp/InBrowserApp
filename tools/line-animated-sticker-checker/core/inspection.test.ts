import { expect, it, vi } from "vitest"
import { inspectSticker } from "./inspection"

const { readApngPreview } = vi.hoisted(() => ({ readApngPreview: vi.fn() }))
vi.mock("@workspace/raster-image/apng-preview", () => ({ readApngPreview }))

function inspect(pixels: number[][]) {
  const poster = new Blob()
  const info = {
    width: 2,
    height: 1,
    count: pixels.length,
    plays: 2,
    seconds: pixels.length / 4,
    colorType: 6,
    poster,
  }
  readApngPreview.mockImplementation(
    async (_buffer: ArrayBuffer, inspectFrame: (canvas: unknown) => void) => {
      for (const data of pixels) {
        inspectFrame({
          canvas: { width: 2, height: 1 },
          getImageData: () => ({ data: Uint8ClampedArray.from(data) }),
        })
      }
      return info
    }
  )
  return { info, result: inspectSticker(new ArrayBuffer(0)) }
}

it("detects motion and requires transparent pixels in every displayed frame", async () => {
  const { info, result } = inspect([
    [12, 3, 4, 255, 0, 0, 0, 0],
    [12, 3, 4, 128, 0, 0, 0, 0],
    [12, 3, 4, 255, 44, 44, 44, 255],
    [12, 3, 4, 255, 0, 0, 0, 0],
  ])
  expect(await result).toEqual({ ...info, transparent: false, moves: true })
})

it("reports transparency but no motion for a single transparent frame", async () => {
  const { result } = inspect([[0, 0, 0, 0, 12, 3, 4, 255]])
  expect(await result).toMatchObject({ transparent: true, moves: false })
})

it("recognizes motion across transparent frames", async () => {
  const { result } = inspect([
    [12, 3, 4, 255, 0, 0, 0, 0],
    [0, 0, 0, 0, 12, 3, 4, 255],
  ])
  expect(await result).toMatchObject({ transparent: true, moves: true })
})

it("reports an opaque background even if a later frame becomes transparent", async () => {
  const opaque = [12, 3, 4, 255, 44, 44, 44, 255]
  const { result } = inspect([opaque, opaque, [12, 3, 4, 255, 0, 0, 0, 0]])
  expect(await result).toMatchObject({ transparent: false, moves: true })
})
