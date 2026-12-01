import { expect, test } from "vitest"
import { decodeLas } from "./las-data"
import { terrainLas } from "./las-example"

test("streams LAS positions and colors, retaining precision relative to the cloud", async () => {
  const data = await decodeLas(new Blob([terrainLas()]))
  expect(data.points).toBe(12_100)
  expect(data.positions.length).toBe(12_100 * 3)
  expect(Array.from(data.positions.subarray(0, 3))).toEqual([0, 0, 0])
  expect(Array.from(data.positions.subarray(3, 5))).toEqual([1, 0])
  expect(data.positions.at(-3)).toBe(109)
  expect(data.positions.at(-2)).toBe(109)
  expect(data.colors?.length).toBe(data.positions.length)
  expect(data.colors?.[0]).toBeGreaterThan(0)
  expect(data.colors?.[1]).toBeGreaterThan(data.colors![0]!)
})

test("samples evenly through the end of a multi-batch point cloud", async () => {
  const headerSize = 227
  const pointsPerPattern = 12_100
  const points = pointsPerPattern * 25
  const file = terrainLas()
  const header = file.slice(0, headerSize)
  const headerView = new DataView(header)
  headerView.setUint32(107, points, true)
  headerView.setUint32(111, points, true)
  const pattern = file.slice(headerSize)
  const repeated = new Blob([
    header,
    ...Array.from({ length: 25 }, () => pattern),
  ])
  const data = await decodeLas(repeated)
  expect(data.points).toBe(points)
  expect(data.positions.length).toBe(300_000 * 3)
  const last = Math.floor((300_000 - 1) * (points / 300_000)) % pointsPerPattern
  expect(data.positions.at(-3)).toBe(last % 110)
  expect(data.positions.at(-2)).toBe(Math.floor(last / 110))
})

test("rejects malformed files instead of returning a blank point cloud", async () => {
  await expect(decodeLas(new Blob(["Not a LAS file"]))).rejects.toThrow(
    /LAS header/
  )
  const data = terrainLas().slice(0, 227)
  await expect(decodeLas(new Blob([data]))).rejects.toThrow(
    /LAS point|LAS header/
  )
})
