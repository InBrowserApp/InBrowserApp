// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest"
import {
  canvasContext,
  createFrameRenderer,
  readAnimation,
} from "@workspace/raster-image/animation-frames"
import { adjust, scaled, target } from "./size"
import { processGif } from "@workspace/raster-image/gif-transform"
vi.mock("@workspace/raster-image/animation-frames", () => ({
  canvasContext: vi.fn(),
  createFrameRenderer: vi.fn(),
  readAnimation: vi.fn(),
}))
afterEach(() => {
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})
const source = { width: 640, height: 360, count: 10 }
const file = new File(["GIF89a"], "motion.gif")
test("rounds independently for presets and adjusts either field", () => {
  expect(adjust(source, "width", "٣٢٠", "ar")).toEqual({
    width: "320",
    height: "180",
  })
  expect(scaled(source, 0.75)).toEqual({ width: "480", height: "270" })
  expect(adjust(source, "width", "184")).toEqual({
    width: "184",
    height: "104",
  })
  expect(adjust({ width: 360, height: 640 }, "height", "184")).toEqual({
    width: "104",
    height: "184",
  })
  expect(adjust(source, "width", "101")).toEqual({ width: "101", height: "57" })
  expect(adjust(source, "height", "1")).toEqual({ width: "2", height: "1" })
  expect(adjust(source, "height", "")).toEqual({ width: "", height: "" })
  expect(adjust(source, "width", "1e2")).toEqual({ width: "1e2", height: "" })
  expect(scaled({ width: 1, height: 2 }, 0.25)).toEqual({
    width: "1",
    height: "1",
  })
  for (const width of ["0", "4097", "-1", "1e2", "3.2", ""])
    expect(target(source, { width, height: "1" })).toBe("size")
  for (const height of ["0", "4097", "-1"])
    expect(target(source, { width: "1", height })).toBe("size")
  expect(target(source, scaled(source, 1))).toBe("same")
  expect(target({ ...source, count: 50 }, scaled(source, 5))).toBe("limit")
  expect(target(source, scaled(source, 0.5))).toEqual({
    width: 320,
    height: 180,
  })
})
test("bounds file and frame sizes before allocating a canvas", async () => {
  expect(await processGif({ file: { size: 25_000_001 } as File })).toEqual({
    kind: "limit",
  })
  expect(await processGif({ file: new File(["other"], "a.gif") })).toEqual({
    kind: "invalid",
  })
  const input = { ...source, orientation: 1, plays: 0, frames: [] } as const
  vi.mocked(readAnimation)
    .mockResolvedValueOnce({ ...input, width: 5000 })
    .mockResolvedValue(input)
  expect(await processGif({ file })).toEqual({ kind: "limit" })
  expect(
    await processGif({
      file: new File(["GIF87a"], "x"),
      size: { width: 4096, height: 4096 },
    })
  ).toEqual({ kind: "limit" })
  expect(createFrameRenderer).not.toHaveBeenCalled()
})
test("resizes each composited frame and preserves stored zero and nonzero delays", async () => {
  const poster = new Blob()
  class Canvas {
    convertToBlob = async () => poster
  }
  vi.stubGlobal("OffscreenCanvas", Canvas)
  const close = vi.fn()
  vi.stubGlobal("createImageBitmap", async () => ({ close }))
  const ctx = {
    canvas: new Canvas(),
    clearRect: vi.fn(),
    drawImage: vi.fn(),
    getImageData: vi.fn(() => ({
      data: new Uint8ClampedArray([255, 0, 0, 255]),
    })),
  }
  vi.mocked(canvasContext).mockReturnValue(
    ctx as unknown as OffscreenCanvasRenderingContext2D
  )
  vi.mocked(readAnimation).mockResolvedValue({
    ...source,
    orientation: 1,
    plays: 3,
    frames: [],
    count: 2,
  })
  const renderer = {
    context: ctx,
    async visitFrames(
      fn: (context: typeof ctx, frame: unknown) => Promise<unknown>
    ) {
      if ((await fn(ctx, { storedDelay: 0, delay: 100 })) !== false)
        await fn(ctx, { delay: 130 })
    },
  }
  vi.mocked(createFrameRenderer).mockReturnValue(
    renderer as unknown as ReturnType<typeof createFrameRenderer>
  )
  expect(await processGif({ file })).toEqual({
    kind: "source",
    info: { ...source, count: 2 },
    poster,
  })
  const reply = await processGif({ file, size: { width: 1, height: 1 } })
  expect(reply.kind).toBe("result")
  if (reply.kind !== "result") throw Error()
  const bytes = new Uint8Array(await reply.animation.arrayBuffer())
  const delays = Array.from(bytes.keys())
    .filter((i) => bytes[i] === 33 && bytes[i + 1] === 249)
    .map((i) => bytes[i + 4])
  expect(delays).toEqual([0, 13])
  expect(close).toHaveBeenCalledOnce()
  expect(ctx.clearRect).toHaveBeenCalledTimes(3)
  await processGif({ file, size: { x: 23, y: 34, width: 1, height: 1 } })
  expect(ctx.getImageData).toHaveBeenLastCalledWith(23, 34, 1, 1)
})
