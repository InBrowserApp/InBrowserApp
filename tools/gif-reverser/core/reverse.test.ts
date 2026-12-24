// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest"
import {
  readAnimation,
  createFrameRenderer,
} from "@workspace/raster-image/animation-frames"
import { createGifEncoder } from "@workspace/raster-image/gif-encoder"
import { reverseGif } from "./reverse"
vi.mock("@workspace/raster-image/animation-frames", () => ({
  readAnimation: vi.fn(),
  createFrameRenderer: vi.fn(),
}))
vi.mock("@workspace/raster-image/gif-encoder", () => ({
  createGifEncoder: vi.fn(),
}))
const image = [44, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 68, 1, 0]
function sample(side: number) {
  const lo = side & 255,
    hi = side >> 8
  return new File(
    [
      "GIF89a",
      Uint8Array.of(
        lo,
        hi,
        lo,
        hi,
        128,
        0,
        0,
        0,
        0,
        0,
        255,
        255,
        255,
        ...image,
        ...image,
        ...image,
        ...image,
        59
      ),
    ],
    "sample.gif"
  )
}
const file = sample(1)
const input = {
  width: 12,
  height: 8,
  count: 4,
  plays: 3,
  orientation: 1,
  frames: [],
} as const
afterEach(() => {
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})
test("checks file and decoded limits before allocating full frames", async () => {
  const run = (file: File) => reverseGif({ file, bounce: false })
  expect(await run({ size: 25_000_001 } as File)).toEqual({ kind: "limit" })
  expect(await run(new File(["bad"], "a.gif"))).toEqual({ kind: "invalid" })
  expect(await run(sample(2500))).toEqual({ kind: "limit" })
  expect(await run(new File([file.slice(0, -6)], "cut.gif"))).toEqual({
    kind: "invalid",
  })
  expect(readAnimation).not.toHaveBeenCalled()
  vi.mocked(readAnimation).mockRejectedValueOnce(new Error())
  expect(await run(file)).toEqual({ kind: "invalid" })
  vi.mocked(readAnimation).mockResolvedValueOnce({ ...input, count: 3 })
  expect(await run(file)).toEqual({ kind: "invalid" })
  expect(createFrameRenderer).not.toHaveBeenCalled()
})
test.each([true, false])(
  "pairs frame pixels with stored delays, boomerang=%s",
  async (bounce) => {
    vi.mocked(readAnimation).mockResolvedValue(input)
    const addFrame = vi.fn()
    vi.mocked(createGifEncoder).mockReturnValue({
      addFrame,
      finish: () => new Blob(),
    })
    const close = vi.fn()
    vi.stubGlobal("createImageBitmap", async () => ({ close }))
    let index = 0
    const context = {
      getImageData: () => ({ data: Uint8ClampedArray.of(++index) }),
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      canvas: { convertToBlob: async () => new Blob() },
    }
    vi.mocked(createFrameRenderer).mockReturnValue({
      context,
      async visitFrames(
        visit: (ctx: typeof context, frame: object) => Promise<void>
      ) {
        for (const storedDelay of [0, 10, 120, undefined])
          await visit(context, { storedDelay, delay: 200 })
      },
    } as unknown as ReturnType<typeof createFrameRenderer>)
    const out = await reverseGif({ file, bounce })
    expect(out).toMatchObject({ kind: "done", count: bounce ? 6 : 4 })
    expect(createGifEncoder).toHaveBeenCalledWith(12, 8, bounce ? 0 : 3)
    expect(
      addFrame.mock.calls.map(([data, delay]) => [data[0], delay])
    ).toEqual(
      bounce
        ? [
            [1, 0],
            [2, 10],
            [3, 120],
            [4, 200],
            [3, 120],
            [2, 10],
          ]
        : [
            [4, 200],
            [3, 120],
            [2, 10],
            [1, 0],
          ]
    )
    expect(close).toHaveBeenCalledOnce()
  }
)
test("worker distinguishes invalid inputs from browser failures", async () => {
  const self = { postMessage: vi.fn(), onmessage: vi.fn() }
  vi.stubGlobal("self", self)
  await import("../worker")
  const run = () => self.onmessage({ data: { file, bounce: false } })
  vi.mocked(readAnimation).mockResolvedValue(input)
  vi.mocked(createFrameRenderer)
    .mockImplementationOnce(() => {
      throw new Error("invalid")
    })
    .mockImplementationOnce(() => {
      throw new Error("failed")
    })
  await run()
  expect(self.postMessage).toHaveBeenLastCalledWith({ kind: "invalid" })
  await run()
  expect(self.postMessage).toHaveBeenLastCalledWith({ kind: "failed" })
  await self.onmessage({ data: { file: new File(["bad"], "bad.gif") } })
  expect(self.postMessage).toHaveBeenLastCalledWith({ kind: "invalid" })
})
