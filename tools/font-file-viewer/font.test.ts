// @vitest-environment node
import { readFile } from "node:fs/promises"
import { readSfnt } from "@workspace/font-data"
import { describe, expect, it } from "vitest"
import { inspectFont } from "./font"

describe("font file inspection", () => {
  it.each([
    ["static.ttf", "TTF"],
    ["cff.otf", "OTF"],
    ["static.woff", "WOFF"],
    ["static.woff2", "WOFF2"],
  ])("opens %s and enumerates its Unicode map", async (filename, format) => {
    const file = await readFile(
      new URL(`../font-subset-generator/fixtures/${filename}`, import.meta.url)
    )
    const info = await inspectFont(file, "en")
    expect(info).toMatchObject({ format, axes: [] })
    expect(info.family).toBe("Subset Fixture")
    expect(info.points.length).toBe(10)
    expect(info.points).toContain(0x41)
    expect(info.points).toContain(0x1f600)
    expect(info.glyphCount).toBe(13)
  })

  it("reads a variable web font's name and real axis defaults", async () => {
    const file = await readFile(
      new URL("./assets/roboto-flex-latin.woff2", import.meta.url)
    )
    const info = await inspectFont(file, "en")
    expect(info).toMatchObject({ family: "Roboto Flex", format: "WOFF2" })
    expect(info.axes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: "Weight",
          tag: "wght",
          min: 100,
          default: 400,
          max: 1000,
        }),
        expect.objectContaining({ tag: "opsz", min: 8, default: 14, max: 144 }),
      ])
    )
  })

  it("keeps details available for a symbol font with no Unicode map", async () => {
    const file = await readFile(
      new URL("../font-subset-generator/fixtures/static.ttf", import.meta.url)
    )
    const cmap = readSfnt(file).tables.get("cmap")!
    for (let index = 0; index < cmap.getUint16(2); index++) {
      const offset = 4 + index * 8
      cmap.setUint16(offset, 3)
      cmap.setUint16(offset + 2, 0)
    }
    const info = await inspectFont(file, "en")
    expect(info.family).toBe("Subset Fixture")
    expect(info.points.length).toBe(0)
  })
})
