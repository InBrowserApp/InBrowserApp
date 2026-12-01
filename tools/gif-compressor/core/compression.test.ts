// @vitest-environment node

import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import {
  ImageMagick,
  MagickFormat,
  MagickImage,
  PixelCollection,
  initializeImageMagick,
} from "@imagemagick/magick-wasm"
import { afterEach, beforeAll, expect, it, vi } from "vitest"
import { compressGif } from "./compression"
import { hasGifHeader } from "./gif-header"

const require = createRequire(import.meta.url)
const fixture = (name: string) =>
  readFile(
    join(dirname(fileURLToPath(import.meta.url)), "fixtures", `${name}.gif`)
  )

beforeAll(async () => {
  await initializeImageMagick(
    await readFile(require.resolve("@imagemagick/magick-wasm/magick.wasm"))
  )
})
afterEach(() => vi.restoreAllMocks())

function inspect(input: Uint8Array) {
  return ImageMagick.readCollection(input, MagickFormat.Gif, (frames) => {
    frames.coalesce()
    return frames.map((frame) => ({
      width: frame.width,
      height: frame.height,
      delay: frame.animationDelay,
      loop: frame.animationIterations,
      signature: frame.signature,
      cornerAlpha: frame.getPixels(
        (pixels) => pixels.toByteArray(0, 0, 1, 1, "A")?.[0]
      ),
    }))
  })
}

it("recognizes both GIF signatures and rejects other bytes", () => {
  const encoder = new TextEncoder()
  expect(hasGifHeader(encoder.encode("GIF87a"))).toBe(true)
  expect(hasGifHeader(encoder.encode("GIF89a"))).toBe(true)
  expect(hasGifHeader(encoder.encode("PNG"))).toBe(false)
})

it("reduces repeated moving content with exact composited frames and timing", async () => {
  const input = await fixture("motion")
  const compressed = compressGif(input, "lossless")
  expect(compressed).not.toBeNull()
  expect(compressed!.byteLength).toBeLessThan(input.byteLength)
  expect(inspect(compressed!)).toEqual(inspect(input))
})

it.each(["balanced", "smaller"] as const)(
  "preserves timing, dimensions, and transparency with %s",
  async (mode) => {
    const input = await fixture("motion")
    const compressed = compressGif(input, mode)
    expect(compressed).not.toBeNull()
    expect(compressed!.byteLength).toBeLessThan(input.byteLength)
    const comparable = (bytes: Uint8Array) =>
      inspect(bytes).map((frame) => ({ ...frame, signature: undefined }))
    expect(comparable(compressed!)).toEqual(comparable(input))
  }
)

it("keeps the original when it is already smaller", async () => {
  expect(compressGif(await fixture("tiny"), "lossless")).toBeNull()
})

it("keeps the original when a smaller candidate no longer matches its frames", async () => {
  vi.spyOn(MagickImage.prototype, "signature", "get").mockReturnValueOnce(
    "changed"
  )
  expect(compressGif(await fixture("motion"), "lossless")).toBeNull()
})

it("fails rather than returning unchecked transparency", async () => {
  vi.spyOn(PixelCollection.prototype, "toByteArray").mockReturnValueOnce(null)
  const input = await fixture("motion")
  expect(() => compressGif(input, "balanced")).toThrow(
    "Could not read GIF transparency"
  )
})

it("keeps the original when optimizing a partial frame would drop background transparency", async () => {
  expect(compressGif(await fixture("partial-frame"), "balanced")).toBeNull()
})
