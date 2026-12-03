import { readPreferredUnicodeCoverage } from "@workspace/font-data"
import { expect, it } from "vitest"

const format4 = 20
const format12 = 44

function unicodeMap() {
  const view = new DataView(new ArrayBuffer(72))
  view.setUint16(2, 2)
  view.setUint16(4, 3)
  view.setUint16(6, 1)
  view.setUint32(8, format4)
  view.setUint16(12, 3)
  view.setUint16(14, 10)
  view.setUint32(16, format12)

  // The BMP subtable maps A and the full-repertoire subtable maps C.
  view.setUint16(format4, 4)
  view.setUint16(format4 + 2, 24)
  view.setUint16(format4 + 6, 2)
  view.setUint16(format4 + 14, 65)
  view.setUint16(format4 + 18, 65)
  view.setInt16(format4 + 20, -64)

  view.setUint16(format12, 12)
  view.setUint32(format12 + 4, 28)
  view.setUint32(format12 + 12, 1)
  view.setUint32(format12 + 16, 67)
  view.setUint32(format12 + 20, 67)
  view.setUint32(format12 + 24, 1)
  return view
}

it("uses the full-repertoire subtable when the mappings disagree", () => {
  const has = readPreferredUnicodeCoverage(unicodeMap(), 4)
  expect(has(65)).toBe(false)
  expect(has(67)).toBe(true)
})

it("treats missing or out-of-range glyph IDs as unsupported", () => {
  const view = unicodeMap()
  const has = readPreferredUnicodeCoverage(view, 4)
  view.setUint32(format12 + 24, 0)
  expect(has(67)).toBe(false)
  view.setUint32(format12 + 24, 4)
  expect(has(67)).toBe(false)
})

it("rejects format 4 glyph arrays that overrun the declared subtable", () => {
  const view = unicodeMap()
  view.setUint16(format4 + 22, 10)
  expect(() => readPreferredUnicodeCoverage(view, 4)).toThrow("INVALID_FONT")
})
