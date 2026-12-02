import { expect, test } from "vitest"
import { cropWindow, formatBounds, worldBounds } from "./crop"
import type { Bounds, PixelWindow } from "./crop"

const sample = {
  west: -122.58,
  north: 47.71,
  pixelWidth: 0.001,
  pixelHeight: 0.001,
  width: 320,
  height: 212,
}

test("keeps exact pixel boundaries despite geographic rounding", () => {
  const window = cropWindow(sample, [-122.555, 47.594, -122.425, 47.694])
  expect(window).toEqual([25, 16, 130, 100])
  const bounds = worldBounds(sample, window!)
  expect(bounds[0]).toBeCloseTo(-122.555, 12)
  expect(bounds[1]).toBeCloseTo(47.594, 12)
  expect(bounds[2]).toBeCloseTo(-122.425, 12)
  expect(bounds[3]).toBeCloseTo(47.694, 12)
})

test("snaps overlapping projected bounds outward and intersects the raster", () => {
  const projected = {
    west: 500000,
    north: 5200000,
    pixelWidth: 30,
    pixelHeight: 20,
    width: 3,
    height: 4,
  }
  const window = cropWindow(projected, [499950, 5199949, 500031, 5200025])
  expect(window).toEqual([0, 0, 2, 3])
  expect(worldBounds(projected, window!)).toEqual([
    500000, 5199940, 500060, 5200000,
  ])
  expect(cropWindow(projected, [500090, 5199949, 500110, 5200025])).toBeNull()
  expect(cropWindow(projected, [500040, 5199949, 500030, 5200025])).toBeNull()
})

test("the reported bounds round-trip at survey-scale resolution", () => {
  for (const grid of [
    {
      ...sample,
      west: Number("500000.12345678935"),
      north: 5200000.987654321,
      pixelWidth: 0.05,
      pixelHeight: 0.05,
    },
    {
      ...sample,
      west: 500000.123456789,
      north: 5200000.123456789,
      pixelWidth: 0.001,
      pixelHeight: 0.001,
    },
    {
      ...sample,
      west: -122.5800000000003,
      north: 47.7100000000003,
      pixelWidth: 0.000001,
      pixelHeight: 0.000001,
    },
  ]) {
    const window: PixelWindow = [25, 16, 130, 100]
    const bounds = worldBounds(grid, window)
    expect(cropWindow(grid, bounds)).toEqual(window)
    expect(
      cropWindow(grid, formatBounds(grid, bounds).map(Number) as Bounds)
    ).toEqual(window)
  }
})
