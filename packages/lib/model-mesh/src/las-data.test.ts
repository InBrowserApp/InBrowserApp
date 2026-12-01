import { expect, test } from "vitest"
import { decodeLas } from "./las-data"
import { terrainLas } from "./las-example"

function repeatTerrain(repeats: number) {
  const original = new Uint8Array(terrainLas())
  const headerSize = 227
  const pattern = original.subarray(headerSize)
  const bytes = new Uint8Array(headerSize + pattern.length * repeats)
  bytes.set(original.subarray(0, headerSize))
  const view = new DataView(bytes.buffer)
  view.setUint32(107, 12_100 * repeats, true)
  view.setUint32(111, 12_100 * repeats, true)
  for (
    let offset = headerSize;
    offset < bytes.length;
    offset += pattern.length
  ) {
    bytes.set(pattern, offset)
  }
  return bytes
}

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
  const data = await decodeLas(new Blob([repeatTerrain(25)]))
  expect(data.points).toBe(302_500)
  expect(data.positions.length).toBe(300_000 * 3)
  expect(data.positions.at(-3)).toBe(109)
  expect(data.positions.at(-2)).toBe(109)
})

test("reads dark 16-bit colors with the same scale as the rest of the file", async () => {
  const file = repeatTerrain(5)
  const view = new DataView(file.buffer)
  for (let row = 0; row < 45_000; row++) {
    const rgb = 227 + row * 26 + 20
    for (const offset of [rgb, rgb + 2, rgb + 4])
      view.setUint16(offset, 255, true)
  }
  const { colors } = await decodeLas(new Blob([file]))
  expect(Array.from(colors!.subarray(0, 3))).toEqual([0, 0, 0])
  expect(colors!.at(-2)).toBeGreaterThan(0.1)
})

test("keeps colors from files with all RGB channels stored as 8-bit values", async () => {
  const file = terrainLas()
  const view = new DataView(file)
  for (let rgb = 227 + 20; rgb < file.byteLength; rgb += 26) {
    view.setUint16(rgb, 42, true)
    view.setUint16(rgb + 2, 111, true)
    view.setUint16(rgb + 4, 129, true)
  }
  const { colors } = await decodeLas(new Blob([file]))
  expect(colors?.[0]).toBeGreaterThan(0)
  expect(colors?.[1]).toBeGreaterThan(0.1)
  expect(colors?.[2]).toBeGreaterThan(colors![1]!)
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
