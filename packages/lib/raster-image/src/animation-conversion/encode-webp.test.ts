import { afterEach, expect, test, vi } from "vitest"
import { encodePngFramesWithImg2Webp } from "../img2webp-encoder"
import { webpEncoder } from "./encode-webp"
import { readAnimatedWebp } from "./webp"

vi.mock("../img2webp-encoder", () => ({
  encodePngFramesWithImg2Webp: vi.fn(),
}))

const encode = vi.mocked(encodePngFramesWithImg2Webp)
const context = {
  canvas: {
    convertToBlob: () => Promise.resolve(new Blob([new Uint8Array([1, 2, 3])])),
  },
} as unknown as OffscreenCanvasRenderingContext2D

afterEach(() => encode.mockReset())

test("retains animated timing and loop count when the codec collapses identical frames", async () => {
  const still = Uint8Array.from(
    Buffer.from(
      "UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAEAdQpv6VsqqBiOh/AAA=",
      "base64"
    )
  )
  encode.mockResolvedValue(still)
  const encoder = webpEncoder(1, 1, 3)
  await encoder.addFrame(context, 67)
  await encoder.addFrame(context, 128)
  const converted = await encoder.finish()
  const decoded = readAnimatedWebp(await converted.arrayBuffer())
  expect(decoded.plays).toBe(3)
  expect(decoded.frames.map((frame) => frame.delay)).toEqual([67, 128])
  const first = decoded.frames[0]!
  expect(first.blend).toBe(false)
  expect(new Uint8Array(await first.image().arrayBuffer())).toEqual(still)
})
