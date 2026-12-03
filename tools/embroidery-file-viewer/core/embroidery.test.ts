// @vitest-environment node

import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"
import { readEmbroidery } from "./embroidery"

function dst(...commands: number[][]) {
  const bytes = new Uint8Array(512 + 3 * commands.length)
  bytes.fill(0x20, 0, 512)
  bytes.set(new TextEncoder().encode("LA:Test\r"))
  commands.forEach((record, index) => bytes.set(record, 512 + 3 * index))
  return bytes.buffer
}

// Byte offsets for the optional PES thread table when its metadata strings are empty.
const pesThreadTableOffsets: Record<string, number> = {
  "0050": 70,
  "0060": 82,
  "0080": 86,
  "0090": 101,
  "0100": 109,
}

function pes(
  stitches: number[],
  { version = "0001", palette = [5], customColors = [] as number[] } = {}
) {
  const pec = 160
  const block = pec + 512
  const bytes = new Uint8Array(block + 16 + stitches.length)
  const view = new DataView(bytes.buffer)
  const encoder = new TextEncoder()
  bytes.set(encoder.encode(`#PES${version}`))
  view.setUint32(8, pec, true)
  bytes.set(encoder.encode("LA:"), pec)
  bytes[pec + 48] = palette.length - 1
  bytes.set(palette, pec + 49)
  view.setUint16(block + 2, 16 + stitches.length, true)
  bytes.set(stitches, block + 16)

  const table = pesThreadTableOffsets[version]
  if (table !== undefined) {
    view.setUint16(table + 6, customColors.length, true)
    for (const [index, color] of customColors.entries()) {
      const rgb = table + 9 + index * 12
      bytes.set([color >> 16, color >> 8, color], rgb)
    }
  }
  return bytes.buffer
}

describe("readEmbroidery", () => {
  it("reads DST coordinates, skips jumps and keeps the color-change order", () => {
    const result = readEmbroidery(
      dst(
        [0x00, 0x04, 0x83], // Jump to x=27.
        [0x00, 0x00, 0x03],
        [0x04, 0x10, 0x03], // Stitch +9 in x and +27 in y.
        [0x00, 0x00, 0xc3],
        [0x00, 0x20, 0x83], // Jump -27 in y.
        [0x00, 0x00, 0x03],
        [0x02, 0x00, 0x03],
        [0x00, 0x00, 0xf3]
      )
    )
    expect(result).toEqual({
      bounds: { left: 27, top: 0, width: 9, height: 27 },
      stitches: 4,
      threads: [
        {
          color: undefined,
          paths: [
            [
              [27, 0],
              [36, 27],
            ],
          ],
        },
        {
          color: undefined,
          paths: [
            [
              [36, 0],
              [35, 0],
            ],
          ],
        },
      ],
    })
  })

  it("reads sewn paths and custom PES thread RGBs from a usable PES design", () => {
    const sample = readFileSync(
      fileURLToPath(new URL("../wildflower.pes", import.meta.url))
    )
    const result = readEmbroidery(Uint8Array.from(sample).buffer)
    expect(result.threads.map(({ color }) => color)).toEqual([
      "#2b634e",
      "#b63b5f",
      "#a86712",
    ])
    expect(result.bounds).toEqual({
      left: -169,
      top: -154,
      width: 316,
      height: 397,
    })
    expect(result.stitches).toBe(3452)
  })

  it("omits stops with no sewn paths while preserving subsequent thread colors", () => {
    const data = dst(
      [0, 0, 3],
      [0, 0, 0xc3],
      [0, 0, 0xc3],
      [1, 0, 3],
      [0, 0, 0xf3]
    )
    new Uint8Array(data).set(
      new TextEncoder().encode(
        "TC:#112233,First,1\rTC:#445566,Pause,2\rTC:#778899,Next,3\r"
      ),
      8
    )
    const result = readEmbroidery(data)
    expect(result.threads.map(({ color }) => color)).toEqual([
      "#112233",
      "#778899",
    ])
    expect(result.stitches).toBe(2)
  })

  it("rejects unknown files and truncated stitch records", () => {
    expect(() => readEmbroidery(new Uint8Array([1, 2, 3]).buffer)).toThrow(
      "Unsupported embroidery format"
    )
    expect(() =>
      readEmbroidery(dst([0, 0, 3], [0, 0, 3]).slice(0, 516))
    ).toThrow("Truncated DST stitch record")
  })

  it("reads DST sequin eject positions and accepts complete records without an end marker", () => {
    const data = dst([0, 0, 3], [0, 0, 0x43], [1, 0, 0x83])
    expect(readEmbroidery(data).threads[0]?.paths).toEqual([[[0, 0]], [[1, 0]]])
  })

  it("rejects DST records without the low-bit marker and files with no stitches", () => {
    expect(() => readEmbroidery(dst([0, 0, 0]))).toThrow(
      "Invalid DST stitch record"
    )
    expect(() => readEmbroidery(dst([0, 0, 0xf3]))).toThrow("No stitches")
    expect(() => readEmbroidery(dst())).toThrow("Unsupported embroidery format")
  })

  it.each(["0050", "0060", "0080", "0090", "0100"])(
    "reads the custom thread color from PES %s",
    (version) => {
      const data = pes([0, 0, 0xff], { version, customColors: [0x419c67] })
      expect(readEmbroidery(data).threads[0]?.color).toBe("#419c67")
    }
  )

  it("reuses a custom thread on a repeated palette index and fills missing colors from the Brother chart", () => {
    const data = pes([0, 0, 0xfe, 0xb0, 2, 2, 0, 0xfe, 0xb0, 1, 1, 0, 0xff], {
      version: "0060",
      palette: [5, 2, 5],
      customColors: [0xb4c8d0],
    })
    expect(readEmbroidery(data).threads.map(({ color }) => color)).toEqual([
      "#b4c8d0",
      "#0a55a3",
      "#b4c8d0",
    ])
  })

  it("allows a PEC stream without a palette and uses the standard palette for old PES files", () => {
    expect(
      readEmbroidery(pes([0, 0, 0xff], { palette: [] })).threads[0]?.color
    ).toBeUndefined()
    expect(readEmbroidery(pes([0, 0, 0xff])).threads[0]?.color).toBe("#ed171f")
  })

  it("uses the PEC palette when an optional PES color table is unavailable", () => {
    const unsupportedFills = pes([0, 0, 0xff], {
      version: "0060",
      customColors: [0x419c67],
    })
    new Uint8Array(unsupportedFills)[82] = 1
    expect(readEmbroidery(unsupportedFills).threads[0]?.color).toBe("#ed171f")

    const unreadableMetadata = pes([0, 0, 0xff], { version: "0060" })
    new Uint8Array(unreadableMetadata)[16] = 0xff
    expect(readEmbroidery(unreadableMetadata).threads[0]?.color).toBe("#ed171f")

    const truncatedThread = pes([0, 0, 0xff], {
      version: "0060",
      customColors: [0x419c67],
    })
    new Uint8Array(truncatedThread)[101] = 0xff
    expect(() => readEmbroidery(truncatedThread)).toThrow(
      "Truncated PES thread table"
    )
  })

  it("rejects wrong offsets, missing PEC labels and invalid stitch block lengths", () => {
    const outOfBounds = pes([0, 0, 0xff])
    new DataView(outOfBounds).setUint32(8, 0, true)
    expect(() => readEmbroidery(outOfBounds)).toThrow("Invalid PES PEC header")
    expect(() => readEmbroidery(pes([0, 0, 0xff]).slice(0, 40))).toThrow(
      "Invalid PES PEC header"
    )

    const noLabel = pes([0, 0, 0xff])
    new Uint8Array(noLabel)[160] = 0
    expect(() => readEmbroidery(noLabel)).toThrow("Invalid PES PEC header")
    expect(() => readEmbroidery(pes([0, 0, 0xff]).slice(0, -1))).toThrow(
      "Invalid PEC stitch block length"
    )

    const zeroLength = pes([0, 0, 0xff])
    new DataView(zeroLength).setUint16(160 + 512 + 2, 0, true)
    expect(() => readEmbroidery(zeroLength)).toThrow(
      "Invalid PEC stitch block length"
    )
  })

  it("rejects incomplete PEC coordinates and color changes and requires the end marker", () => {
    expect(() => readEmbroidery(pes([0]))).toThrow("Truncated PEC coordinate")
    expect(() => readEmbroidery(pes([0x80]))).toThrow(
      "Truncated PEC coordinate"
    )
    expect(() => readEmbroidery(pes([0xfe, 0xb0]))).toThrow(
      "Truncated PEC color change"
    )
    expect(() => readEmbroidery(pes([0, 0]))).toThrow("Missing PEC end command")
  })
})
