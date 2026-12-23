// @vitest-environment node
import { expect, test } from "vitest"
import { fits, tiff } from "./tiff"
import { zlibSync, unzlibSync } from "fflate"

test("limits both canvas sides and the pixel area", () => {
  expect(fits(8192, 1)).toBe(true)
  expect(fits(8193, 1)).toBe(false)
  expect(fits(1, 8193)).toBe(false)
  expect(fits(4000, 4000)).toBe(true)
  expect(fits(4001, 4000)).toBe(false)
})

test.each([1, 2])(
  "links %i directories with aligned RGB strips and print resolution",
  async (count) => {
    const colors = [
      new Uint8Array([23, 45, 67]),
      new Uint8Array([1, 2, 3, 4, 5, 6]),
    ].slice(0, count)
    const blob = tiff(
      colors.map((rgb) => ({
        width: rgb.length / 3,
        height: 1,
        strip: new Blob([zlibSync(rgb)]),
      })),
      300
    )
    expect(blob.type).toBe("image/tiff")
    const data = new DataView(await blob.arrayBuffer())
    const short = (pos: number) => data.getUint16(pos, true)
    const long = (pos: number) => data.getUint32(pos, true)
    expect(long(0)).toBe(0x002a4949)
    let start = long(4)
    for (const color of colors) {
      const tags = new Map<number, number>()
      const end = start + 2 + 12 * short(start)
      for (let pos = start + 2; pos < end; pos += 12)
        tags.set(short(pos), long(pos + 8))
      expect(tags.get(254)).toBe(count > 1 ? 2 : 0)
      expect(tags.get(256)).toBe(color.length / 3)
      expect(tags.get(259)).toBe(8)
      expect(tags.get(296)).toBe(2)
      for (const tag of [282, 283]) {
        const offset = tags.get(tag)!
        expect([long(offset), long(offset + 4)]).toEqual([300, 1])
      }
      const strip = tags.get(273)!
      expect(strip % 2).toBe(0)
      expect(
        unzlibSync(new Uint8Array(data.buffer, strip, tags.get(279)))
      ).toEqual(color)
      start = long(end)
    }
    expect(start).toBe(0)
  }
)
