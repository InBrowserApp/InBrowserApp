import { unzlibSync } from "fflate"
import { describe, expect, it, vi } from "vitest"
import { encodeStorePng } from "./png"

describe("store icon encoding", () => {
  it.each([3, 4] as const)(
    "writes sRGB PNGs with %i channels and exact source colors",
    async (channels) => {
      const pixels = new Uint8ClampedArray([
        200, 100, 50, 255, 20, 120, 30, 255, 0, 100, 255, 255, 255, 0, 0, 255,
      ])
      const blob = await encodeStorePng(pixels, 2, channels)
      expect(blob.type).toBe("image/png")
      const bytes = new Uint8Array(await blob.arrayBuffer())
      expect(Array.from(bytes.subarray(0, 8))).toEqual([
        137, 80, 78, 71, 13, 10, 26, 10,
      ])
      const view = new DataView(bytes.buffer)
      const decoder = new TextDecoder()
      const chunks = new Map<string, Uint8Array>()
      for (let offset = 8; offset < bytes.length;) {
        const length = view.getUint32(offset)
        chunks.set(
          decoder.decode(bytes.subarray(offset + 4, offset + 8)),
          bytes.subarray(offset + 8, offset + 8 + length)
        )
        offset += length + 12
      }
      expect(Array.from(chunks.keys())).toEqual([
        "IHDR",
        "sRGB",
        "IDAT",
        "IEND",
      ])
      expect([...chunks.get("IHDR")!]).toEqual([
        0,
        0,
        0,
        2,
        0,
        0,
        0,
        2,
        8,
        channels === 3 ? 2 : 6,
        0,
        0,
        0,
      ])
      expect([...chunks.get("sRGB")!]).toEqual([0])
      const rows = unzlibSync(chunks.get("IDAT")!)
      const stride = 1 + 2 * channels
      for (let row = 0; row < 2; row++) {
        const start = row * stride
        expect(rows[start]).toBe(1)
        for (let i = 0; i < channels; i++) {
          const first = rows[start + 1 + i]!
          const second = (first + rows[start + 1 + channels + i]!) & 255
          expect(first).toBe(pixels[row * 8 + i])
          expect(second).toBe(pixels[row * 8 + i + 4])
        }
      }
    }
  )

  it("keeps a high-entropy Play icon below the 1024 KB limit", async () => {
    const size = 512
    const pixels = new Uint8ClampedArray(size * size * 4)
    let random = 0x12345678
    for (let index = 0; index < pixels.length; index += 4) {
      random ^= random << 13
      random ^= random >>> 17
      random ^= random << 5
      pixels.set(
        [random & 255, (random >>> 8) & 255, (random >>> 16) & 255, 255],
        index
      )
    }
    expect((await encodeStorePng(pixels, size, 4)).size).toBeLessThan(1_024_000)
  })

  it("keeps PNG export available without the browser compressor", async () => {
    vi.stubGlobal("CompressionStream", undefined)
    try {
      const blob = await encodeStorePng(
        new Uint8ClampedArray([0, 0, 0, 255]),
        1,
        4
      )
      expect(blob.type).toBe("image/png")
      expect(blob.size).toBeGreaterThan(50)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
