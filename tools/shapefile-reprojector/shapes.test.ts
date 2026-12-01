import { expect, it } from "vitest"
import { reprojectShapes } from "./shapes"

function pointRecord(size: number) {
  const data = new Uint8Array(108 + size)
  const file = new DataView(data.buffer)
  file.setInt32(0, 9994)
  file.setInt32(24, data.length / 2)
  file.setInt32(28, 1000, true)
  file.setInt32(32, 11, true)
  file.setInt32(100, 1)
  file.setInt32(104, size / 2)
  file.setInt32(108, 11, true)
  file.setFloat64(112, 2, true)
  file.setFloat64(120, 45, true)
  if (size >= 28) file.setFloat64(128, 90, true)
  if (size === 36) file.setFloat64(136, 15, true)
  return data
}

it("rewrites point XY, bounds and offsets without modifying Z or M", () => {
  const input = pointRecord(36)
  const { shp, shx } = reprojectShapes(input, (x, y) => [x + 100, y + 300])
  const shape = new DataView(shp.buffer)
  expect(
    [112, 120, 128, 136].map((offset) => shape.getFloat64(offset, true))
  ).toEqual([102, 345, 90, 15])
  expect(
    [36, 44, 52, 60].map((offset) => shape.getFloat64(offset, true))
  ).toEqual([102, 345, 102, 345])
  expect(new DataView(input.buffer).getFloat64(112, true)).toBe(2)
  const index = new DataView(shx.buffer)
  expect(shx).toHaveLength(108)
  expect(index.getInt32(24)).toBe(54)
  expect(index.getInt32(100)).toBe(50)
  expect(index.getInt32(104)).toBe(18)
  expect(index.getFloat64(36, true)).toBe(102)
})

it("accepts PointZ with no M field and rejects a truncated Z field", () => {
  const keep = (x: number, y: number): [number, number] => [x, y]
  expect(reprojectShapes(pointRecord(28), keep).shp).toHaveLength(136)
  expect(() => reprojectShapes(pointRecord(20), keep)).toThrow(
    "Invalid Shapefile"
  )
})
