// @vitest-environment node

import { readFileSync } from "node:fs"
import { expect, test } from "vitest"
import { openImage, preparePreview, renderPreview } from "./image"

test("reads the EXR sample, keeps its orientation, and brightens shadows by exposure", () => {
  const file = Uint8Array.from(
    readFileSync(new URL("./assets/sunset.exr", import.meta.url))
  )
  const image = openImage(file.buffer)
  expect(image.info).toEqual({ format: "OpenEXR", width: 720, height: 360 })
  const preview = preparePreview(image, 36)
  expect([preview.width, preview.height]).toEqual([36, 18])
  const normal = renderPreview(preview, 0)
  const bright = renderPreview(preview, 2)
  expect(normal.pixels[2]).toBeGreaterThan(normal.pixels.at(-2)!)
  expect(bright.pixels.at(-2)).toBeGreaterThan(normal.pixels.at(-2)!)
})

function radiance(format = "rgbe") {
  const header = new TextEncoder().encode(
    `#?RADIANCE\nFORMAT=32-bit_rle_${format}\n\n-Y 2 +X 1\n`
  )
  const image = new Uint8Array(header.length + 8)
  image.set(header)
  image.set([128, 0, 0, 128, 0, 64, 0, 128], header.length)
  return image.buffer
}

test("reads Radiance RGBE rows in display order", () => {
  const image = openImage(radiance())
  expect(image.info).toEqual({ format: "Radiance HDR", width: 1, height: 2 })
  expect([...renderPreview(preparePreview(image), 0).pixels]).toEqual([
    188, 0, 0, 255, 0, 137, 0, 255,
  ])
})

test("rejects XYZE and non-HDR input", () => {
  expect(() => openImage(radiance("xyze"))).toThrow("Expected Radiance RGBE")
  expect(() => openImage(new ArrayBuffer(0))).toThrow("Unsupported HDR image")
})
