import { readFile } from "node:fs/promises"
import {
  inspectRaster,
  northUpGrid,
  previewRaster,
} from "@workspace/geospatial/geotiff"
import { describe, expect, it, vi } from "vitest"
import { distanceFactor, sampleLine } from "./profile"
import { profileCsv } from "./profile-csv"

const calibration = { noData: -9999, scale: 2, offset: 10 }
const signal = new AbortController().signal

describe("DEM sampling", () => {
  it("samples full-resolution tiles in drawing order and preserves NoData", async () => {
    const raster = [
      [8, 3, 4, 5],
      [2, 9, -9999, 1],
      [10, 7, 6, 3],
    ]
    const readRasters = vi.fn(async ({ window: [left, top, right, bottom] }) =>
      Float32Array.from(
        raster.slice(top, bottom).flatMap((row) => row.slice(left, right))
      )
    )
    const image = { getTileWidth: () => 2, getTileHeight: () => 2, readRasters }
    const mask = {
      readRasters: async ({ window }: { window: number[] }) =>
        Uint8Array.from(window[0] === 0 ? [0, 1] : [1, 1]),
    } as unknown as Parameters<typeof sampleLine>[0]
    const grid = {
      west: 100,
      north: 250,
      pixelWidth: 10,
      pixelHeight: 10,
      width: 4,
      height: 3,
    }

    const result = await sampleLine(
      image as unknown as Parameters<typeof sampleLine>[0],
      grid,
      1,
      [
        [3, 1],
        [0, 1],
      ],
      { ...calibration, mask },
      signal
    )
    expect(result).toEqual([
      { distance: 0, elevation: 12 },
      { distance: 10, elevation: null },
      { distance: 20, elevation: 28 },
      { distance: 30, elevation: null },
    ])
    expect(readRasters).toHaveBeenCalledTimes(2)
    expect(readRasters.mock.calls.map(([options]) => options.window)).toEqual([
      [2, 1, 4, 2],
      [0, 1, 2, 2],
    ])
    expect(profileCsv(result)).toBe(
      "distance_m,elevation\r\n0.000000,12\r\n10.000000,\r\n20.000000,28\r\n30.000000,\r\n"
    )
  })

  it("reads geographic distances and elevations from a local GeoTIFF", async () => {
    const file = await readFile(
      "packages/lib/geospatial/src/elevation-example.tif"
    )
    const { image, details } = await inspectRaster(
      new Blob([new Uint8Array(file)])
    )
    const result = await sampleLine(
      image,
      northUpGrid(image)!,
      distanceFactor(image.getGeoKeys())!,
      [
        [48, 144],
        [50, 144],
      ],
      { noData: details.noData, scale: 1, offset: 0 },
      signal
    )
    expect(result.map(({ elevation }) => elevation)).toEqual([232, 229, 227])
    expect(result[2]!.distance).toBeCloseTo(149.7, 0)
  })

  it("distinguishes angular degrees, metres, feet and unknown projected units", () => {
    expect(distanceFactor({ ProjectedCSTypeGeoKey: 32631 })).toBe(1)
    expect(distanceFactor({ GeographicTypeGeoKey: 4326 })).toBeNull()
    expect(distanceFactor({ GeographicTypeGeoKey: 4807 })).toBeUndefined()
    expect(
      distanceFactor({
        GeographicTypeGeoKey: 4326,
        GeogAngularUnitsGeoKey: 9102,
      })
    ).toBeNull()
    expect(
      distanceFactor({
        GeographicTypeGeoKey: 4326,
        GeogAngularUnitsGeoKey: 9101,
      })
    ).toBeUndefined()
    expect(
      distanceFactor({
        ProjectedCSTypeGeoKey: 32610,
        ProjLinearUnitsGeoKey: 9001,
      })
    ).toBe(1)
    expect(
      distanceFactor({
        ProjectedCSTypeGeoKey: 2263,
        ProjLinearUnitsGeoKey: 9003,
      })
    ).toBe(1200 / 3937)
    expect(
      distanceFactor({
        ProjectedCSTypeGeoKey: 32767,
        ProjLinearUnitsGeoKey: 32767,
        ProjLinearUnitSizeGeoKey: 1000,
      })
    ).toBe(1000)
    expect(
      distanceFactor({ GTModelTypeGeoKey: 1, GeographicTypeGeoKey: 4326 })
    ).toBeUndefined()
  })
})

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
    getFileDirectory: () => ({ getValue: () => 1 }),
    getTileHeight: () => 512,
    getArrayForSample: (_band: number, length: number) =>
      new Float32Array(length),
    readRasters,
  } as unknown as Parameters<typeof previewRaster>[0]["image"]

  const tiff = { getImageCount: async () => 1 } as Parameters<
    typeof previewRaster
  >[0]["tiff"]
  const details = {
    width: 3000,
    height: 2000,
    bands: 1,
    color: false,
    crs: null,
    bounds: null,
    noData: null,
  }
  const preview = await previewRaster({ image, tiff, details }, 0)
  expect([preview.width, preview.height]).toEqual([1400, 933])
  expect(Array.from(preview.pixels.slice(0, 4))).toEqual([0, 0, 0, 255])
  expect(Array.from(preview.pixels.slice(-4))).toEqual([255, 255, 255, 255])
  expect(readRasters).toHaveBeenCalledTimes(24)
})
