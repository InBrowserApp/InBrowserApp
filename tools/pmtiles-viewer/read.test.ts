// @vitest-environment node
import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { Compression, TileType } from "pmtiles"
import { encodeTile } from "@maplibre/mlt"
import { openPMTiles } from "./read"

const sample = readFileSync(new URL("./hill-park.pmtiles", import.meta.url))

class RangeFile extends File {
  readonly reads: number[] = []

  override arrayBuffer(): Promise<ArrayBuffer> {
    throw new Error("The viewer must use file slices")
  }

  override slice(start?: number, end?: number, contentType?: string) {
    const range = super.slice(start, end, contentType)
    this.reads.push(range.size)
    return range
  }
}

const png = Uint8Array.from(
  Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/XioAAAAASUVORK5CYII=",
    "base64"
  )
)

function tileArchive({
  tile = png,
  type = TileType.Png,
  version = 3,
  compression = Compression.None,
  internal = Compression.None,
  truncated = false,
  magic = "PMTiles",
} = {}) {
  // One tile at 0/0/0, with one directory entry and empty metadata.
  const header = new Uint8Array(127)
  header.set(new TextEncoder().encode(magic))
  header[7] = version
  const size =
    tile.length < 128
      ? [tile.length]
      : [128 | (tile.length & 127), tile.length >> 7]
  const index = new Uint8Array([1, 0, 1, ...size, 1])
  const meta = new TextEncoder().encode("{}")
  const view = new DataView(header.buffer)
  view.setUint32(8, header.length, true)
  view.setUint32(16, index.length, true)
  view.setUint32(24, header.length + index.length, true)
  view.setUint32(32, meta.length, true)
  view.setUint32(56, header.length + index.length + meta.length, true)
  view.setUint32(64, tile.length, true)
  view.setUint32(72, 1, true)
  view.setUint32(80, 1, true)
  view.setUint32(88, 1, true)
  header[96] = 1
  header[97] = internal
  header[98] = compression
  header[99] = type
  view.setInt32(102, -1800000000, true)
  view.setInt32(106, -850511288, true)
  view.setInt32(110, 1800000000, true)
  view.setInt32(114, 850511288, true)
  return new File(
    [header, index, meta, truncated ? tile.subarray(0, 8) : tile],
    "world.pmtiles"
  )
}

describe("PMTiles archives", () => {
  it("reads a real vector archive through local ranges and returns missing tiles cleanly", async () => {
    const file = new RangeFile(
      [sample, new Uint8Array(1_000_000)],
      "hill-park.pmtiles"
    )
    const result = await openPMTiles(file)
    if (typeof result === "string") throw new Error(result)
    expect(result.details).toMatchObject({
      name: "Hill Park",
      format: "MVT",
      minZoom: 12,
      maxZoom: 15,
      center: [-122.453, 37.757, 12],
      layers: ["park", "trail", "trailhead"],
    })
    const { signal } = new AbortController()
    const data = await result.readTile(12, 654, 1583, signal)
    expect(new Uint8Array(data!)[0]).toBe(0x1a)
    expect(await result.readTile(12, 0, 0, signal)).toBeUndefined()
    expect(file.reads.length).toBeGreaterThan(1)
    expect(file.reads.reduce((a, b) => a + b, 0)).toBeLessThan(file.size)
  })

  it("reads binary raster tiles without a vector catalog", async () => {
    const result = await openPMTiles(tileArchive())
    if (typeof result === "string") throw new Error(result)
    expect(result.details).toMatchObject({
      format: "PNG",
      minZoom: 0,
      maxZoom: 0,
      layers: [],
    })
    expect(
      new Uint8Array(
        (await result.readTile(0, 0, 0, new AbortController().signal))!
      )
    ).toEqual(png)
  })

  it("discovers layers in a valid MLT archive without a metadata catalog", async () => {
    const tile = Uint8Array.from(
      encodeTile([
        {
          name: "summits",
          features: [
            { geometry: { type: "Point", coordinates: [1024, 2048] } },
          ],
        },
      ])
    )
    const result = await openPMTiles(tileArchive({ tile, type: TileType.Mlt }))
    if (typeof result === "string") throw new Error(result)
    expect(result.details).toMatchObject({ format: "MLT", layers: ["summits"] })
  })

  it("distinguishes invalid files and unsupported compression", async () => {
    expect(await openPMTiles(new File(["broken"], "broken.pmtiles"))).toBe(
      "invalid"
    )
    expect(await openPMTiles(tileArchive({ magic: "PMFalse" }))).toBe("invalid")
    expect(await openPMTiles(tileArchive({ version: 2 }))).toBe("invalid")
    expect(await openPMTiles(tileArchive({ truncated: true }))).toBe("invalid")
    expect(
      await openPMTiles(tileArchive({ compression: Compression.Brotli }))
    ).toBe("unsupported")
    expect(await openPMTiles(tileArchive({ internal: Compression.Zstd }))).toBe(
      "unsupported"
    )
  })
})
