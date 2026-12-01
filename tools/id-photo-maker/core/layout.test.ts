import { describe, expect, it } from "vitest"
import {
  cropRect,
  INITIAL_FRAMING,
  PAPERS,
  PHOTO_PRESETS,
  points,
  printPixels,
  printSheet,
  shiftFraming,
  validSize,
} from "./layout"

describe("ID photo dimensions", () => {
  it("converts inches and millimeters to print dimensions", () => {
    expect(printPixels(50.8)).toBe(600)
    expect(printPixels(35)).toBe(413)
    expect(printPixels(45)).toBe(531)
    expect(points(25.4)).toBe(72)
  })

  it("allows practical custom sizes and rejects unset or out-of-range fields", () => {
    expect(validSize({ width: 10, height: 150 })).toBe(true)
    expect(validSize({ width: 0, height: 45 })).toBe(false)
    expect(validSize({ width: 151, height: 45 })).toBe(false)
    expect(validSize({ width: 35, height: 1 })).toBe(false)
    expect(validSize({ width: 35, height: Infinity })).toBe(false)
  })

  it("centers the full fit and keeps shifted, zoomed crops within the source", () => {
    const source = { width: 800, height: 600 }
    const size = PHOTO_PRESETS["2x2"]
    expect(cropRect(source, size, INITIAL_FRAMING)).toEqual({
      x: 100,
      y: 0,
      width: 600,
      height: 600,
    })

    const zoom = { ...INITIAL_FRAMING, zoom: 2 }
    const shift = shiftFraming(source, size, zoom, 0.5, -0.25)
    expect(cropRect(source, size, shift)).toEqual({
      x: 100,
      y: 225,
      width: 300,
      height: 300,
    })
    const edge = shiftFraming(source, size, shift, -20, 20)
    expect(cropRect(source, size, edge)).toEqual({
      x: 500,
      y: 0,
      width: 300,
      height: 300,
    })
  })

  it("centers copies with margins and a cutting gap", () => {
    const photo = PHOTO_PRESETS["35x45"]
    const paper = PAPERS.photo
    const copies = printSheet(photo, paper)
    expect(copies).toHaveLength(6)
    expect(copies[0]).toMatchObject(photo)
    expect(copies[1]!.x - copies[0]!.x).toBeCloseTo(37)
    expect(copies[2]!.y - copies[0]!.y).toBeCloseTo(47)
    expect(copies[0]!.x).toBeGreaterThanOrEqual(5)
    expect(copies[0]!.y).toBeGreaterThanOrEqual(5)
    expect(paper.width - copies[5]!.x - photo.width).toBeCloseTo(copies[0]!.x)
    expect(paper.height - copies[5]!.y - photo.height).toBeCloseTo(copies[0]!.y)
    expect(printSheet({ width: 150, height: 20 }, paper)).toEqual([])
    expect(printSheet({ width: 20, height: 150 }, paper)).toEqual([])
  })
})
