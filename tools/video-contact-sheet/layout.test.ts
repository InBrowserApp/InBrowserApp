import { expect, it } from "vitest"
import { grids, sampleTimes, sheetLayout, timestamp } from "./layout"

it("samples exactly once inside each equally sized part of the video", () => {
  expect(sampleTimes(18, 9)).toEqual([1, 3, 5, 7, 9, 11, 13, 15, 17])
  const short = sampleTimes(0.08, 16)
  expect(short).toHaveLength(16)
  expect(short[0]).toBeCloseTo(0.0025)
  expect(short.at(-1)).toBeCloseTo(0.0775)
})

it("lays out thumbnails in row order without cropping the portrait aspect", () => {
  const layout = sheetLayout(1080, 1920, { grid: "4x3", timestamps: true })
  const { columns, rows } = grids["4x3"]
  expect(layout.cells).toHaveLength(columns * rows)
  expect(layout.frameWidth / layout.frameHeight).toBeCloseTo(9 / 16, 2)
  expect(layout.cells[0]).toMatchObject({ left: 12, top: 12 })
  expect(layout.cells[3]!.top).toBe(layout.cells[0]!.top)
  expect(layout.cells[4]!.left).toBe(layout.cells[0]!.left)
  expect(layout.cells[4]!.top).toBeGreaterThan(layout.cells[0]!.top)
  const bare = sheetLayout(1080, 1920, { grid: "4x3", timestamps: false })
  expect(layout.height - bare.height).toBe(rows * 24)
  expect(bare.width).toBe(layout.width)
})

it("leaves enough caption room for very narrow videos", () => {
  const layout = sheetLayout(90, 1920, { grid: "3x3", timestamps: true })
  expect(layout.frameWidth).toBe(13)
  expect(layout.cells[0]!.frameLeft).toBeGreaterThan(layout.cells[0]!.left)
  expect(layout.frameHeight).toBe(280)
})

it("shows real subsecond samples and carries rounded seconds across hours", () => {
  expect(timestamp(0)).toBe("00:00")
  expect(timestamp(3.125)).toBe("00:03.125")
  expect(timestamp(8.5)).toBe("00:08.5")
  expect(timestamp(3_599.9996)).toBe("01:00:00")
})
