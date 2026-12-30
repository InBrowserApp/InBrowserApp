import { expect, it } from "vitest"
import { unpack } from "./moz-lz4"
function block(size: number, ...data: number[]) {
  return new Uint8Array([
    ...new TextEncoder().encode("mozLz40\0"),
    size,
    0,
    0,
    0,
    ...data,
  ])
}
it("passes JSON through and expands overlapping matches and extended lengths", () => {
  const json = new TextEncoder().encode('{"title":"書"}')
  expect(unpack(json, 100)).toBe(json)
  const packed = block(25, 0x1f, 65, 1, 0, 0, 0x50, 66, 67, 68, 69, 70)
  expect(unpack(packed, 25)).toEqual(
    new TextEncoder().encode("A".repeat(20) + "BCDEF")
  )
  expect(unpack(packed, 24)).toBe("large")
})
it("rejects incomplete runs, invalid offsets and mismatched lengths", () => {
  for (const invalid of [
    block(1),
    block(2, 16, 1),
    block(1, 32, 1, 1),
    block(2, 32),
    block(20, 240, 255),
    block(20, 0, 1),
    block(8, 0, 0, 0),
    block(20, 0, 0, 0),
    block(20, 0, 1, 0),
    block(20, 31, 65, 1, 0),
    block(20, 31, 65, 1, 0, 200, 0),
  ])
    expect(unpack(invalid, 100)).toBeNull()
})
