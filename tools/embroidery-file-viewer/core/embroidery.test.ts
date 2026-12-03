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
})
