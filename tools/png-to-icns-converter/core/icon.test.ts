import { describe, expect, it } from "vitest"
import { buildIcns, iconSizes, squarePlacement } from "./icon"

describe("square framing", () => {
  it("centers the complete image with transparent padding", () => {
    expect(squarePlacement(200, 100, 100, "fit")).toEqual({
      x: 0,
      y: 25,
      width: 100,
      height: 50,
    })
    expect(squarePlacement(50, 100, 100, "fit").x).toBe(25)
  })

  it("centers the crop when filling a square", () => {
    expect(squarePlacement(200, 100, 100, "fill")).toEqual({
      x: -50,
      y: 0,
      width: 200,
      height: 100,
    })
    expect(squarePlacement(100, 100, 32, "fill")).toEqual({
      x: 0,
      y: 0,
      width: 32,
      height: 32,
    })
  })
})

describe("ICNS container", () => {
  it("stores all standard and Retina representations with big-endian lengths", async () => {
    expect(iconSizes).toEqual([16, 32, 64, 128, 256, 512, 1024])
    const frames = new Map(
      iconSizes.map((size) => [
        size,
        new Blob([new Uint8Array(size).fill(size / 16)]),
      ])
    )
    const icon = buildIcns(frames)
    expect(icon.type).toBe("image/icns")
    const bytes = new Uint8Array(await icon.arrayBuffer())
    const view = new DataView(bytes.buffer)
    const decoder = new TextDecoder()
    const readTag = (offset: number) =>
      decoder.decode(bytes.subarray(offset, offset + 4))
    expect(readTag(0)).toBe("icns")
    expect(view.getUint32(4)).toBe(bytes.length)

    let offset = 8
    for (const [tag, size] of [
      ["icp4", 16],
      ["ic11", 32],
      ["icp5", 32],
      ["ic12", 64],
      ["ic07", 128],
      ["ic13", 256],
      ["ic08", 256],
      ["ic14", 512],
      ["ic09", 512],
      ["ic10", 1024],
    ] as const) {
      expect(readTag(offset)).toBe(tag)
      expect(view.getUint32(offset + 4)).toBe(size + 8)
      expect(bytes.subarray(offset + 8, offset + 8 + size)).toEqual(
        new Uint8Array(await frames.get(size)!.arrayBuffer())
      )
      offset += 8 + size
    }
    expect(offset).toBe(bytes.length)
  })

  it("rejects a missing representation", () => {
    expect(() => buildIcns(new Map())).toThrow("Missing PNG representation")
  })
})
