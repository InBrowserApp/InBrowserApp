import { expect, it, vi } from "vitest"
import { previewBand } from "./geotiff-band"
import type { GeoTIFFImage } from "geotiff"

it("downsamples a large band with bounded windows and nearest-neighbor positions", async () => {
  const readRasters = vi.fn(async ({ window: [left, top, right, bottom] }) => {
    expect(right - left).toBeLessThanOrEqual(512)
    expect(bottom - top).toBeLessThanOrEqual(512)
    return Float32Array.from(
      { length: (right - left) * (bottom - top) },
      (_, index) =>
        left +
        (index % (right - left)) +
        10000 * (top + Math.floor(index / (right - left)))
    )
  })
  const image = {
    getWidth: () => 3000,
    getHeight: () => 2000,
    getTileWidth: () => 512,
    getTileHeight: () => 512,
    getArrayForSample: (_band: number, length: number) =>
      new Float32Array(length),
    readRasters,
  } as unknown as GeoTIFFImage

  expect(Array.from(await previewBand(image, 0, 4, 2))).toEqual([
    0, 750, 1500, 2250, 10000000, 10000750, 10001500, 10002250,
  ])
  expect(readRasters).toHaveBeenCalledTimes(8)
})
