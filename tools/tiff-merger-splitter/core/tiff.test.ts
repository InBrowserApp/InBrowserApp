import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { beforeAll, expect, test, vi } from "vitest"
import {
  ImageMagick,
  MagickFormat,
  MagickImageCollection,
  type IMagickImageCollection,
  type MagickReadSettings,
  initializeImageMagick,
} from "@imagemagick/magick-wasm"
import { unzipSync } from "fflate"

import { exportPages, inspectTiff, mergeTiffs } from "./tiff"

const require = createRequire(import.meta.url)
const fixture = (name: string) =>
  readFileSync(`tools/tiff-merger-splitter/fixtures/${name}.tif`)
const file = (name: string) => new File([fixture(name)], name + ".tif")

beforeAll(async () => {
  await initializeImageMagick(
    readFileSync(require.resolve("@imagemagick/magick-wasm/magick.wasm"))
  )
})

function describe(bytes: Uint8Array) {
  return ImageMagick.readCollection(bytes, MagickFormat.Tiff, (images) =>
    images.map((page) => [
      page.signature,
      page.width,
      page.height,
      page.density.x,
      page.density.y,
    ])
  )
}

test("reads mixed TIFF scans and refuses to reduce high-precision images", () => {
  expect(inspectTiff(fixture("scan"))).toBe(2)
  expect(() => inspectTiff(fixture("high-depth"))).toThrow("invalid")
  expect(() => inspectTiff(new Uint8Array(0))).toThrow("emptyFile")
  expect(() => inspectTiff(Uint8Array.of(255, 216, 255))).toThrow("invalid")
})

test("checks that the engine found all declared pages", () => {
  const images = MagickImageCollection.create()
  const create = MagickImageCollection.create
  vi.spyOn(images, "ping").mockImplementation(() => {})
  const temporary = vi
    .spyOn(MagickImageCollection, "create")
    .mockImplementationOnce(() => images)
  try {
    expect(() => inspectTiff(fixture("scan"))).toThrow("invalid")
  } finally {
    temporary.mockRestore()
  }

  const first = fixture("front")
  const missing = create()
  const normalPing = missing.ping.bind(missing)
  vi.spyOn(missing, "ping").mockImplementation(() => normalPing(first))
  const mismatch = vi
    .spyOn(MagickImageCollection, "create")
    .mockImplementationOnce(() => missing)
  try {
    expect(() => inspectTiff(fixture("scan"))).toThrow("invalid")
  } finally {
    mismatch.mockRestore()
  }
})

test("merges all pages in order and retains pixels, dimensions, and resolution", async () => {
  const merged = await mergeTiffs([file("back"), file("scan")])
  expect(merged.type).toBe("image/tiff")
  expect(describe(new Uint8Array(await merged.arrayBuffer()))).toEqual([
    ...describe(fixture("back")),
    ...describe(fixture("scan")),
  ])
})

test("does not silently export a shortened TIFF after a decoded page disappears", async () => {
  const read = ImageMagick.readCollection
  const reader: {
    readCollection(
      bytes: Uint8Array,
      settings: MagickReadSettings,
      callback: (images: IMagickImageCollection) => unknown
    ): unknown
  } = ImageMagick
  const override = vi
    .spyOn(reader, "readCollection")
    .mockImplementation((_bytes, _settings, callback) =>
      read(fixture("front"), MagickFormat.Tiff, callback)
    )
  try {
    await expect(mergeTiffs([file("scan")])).rejects.toThrow("invalid")
    await expect(exportPages(file("scan"), [0, 1], false)).rejects.toThrow(
      "invalid"
    )
  } finally {
    override.mockRestore()
  }
})

test("writes a selection as TIFF or ZIP with all remaining pages excluded", async () => {
  const expected = describe(fixture("scan"))
  const selected = await exportPages(file("scan"), [1], false)
  expect(describe(new Uint8Array(await selected.arrayBuffer()))).toEqual([
    expected[1],
  ])
  const both = await exportPages(file("scan"), [0, 1], false)
  expect(describe(new Uint8Array(await both.arrayBuffer()))).toEqual(expected)
  const zip = await exportPages(file("scan"), [0, 1], true)
  expect(zip.type).toBe("application/zip")
  const parts = unzipSync(new Uint8Array(await zip.arrayBuffer()))
  expect(Object.keys(parts)).toEqual(["page-1.tif", "page-2.tif"])
  expect(Object.values(parts).map((page) => describe(page)[0])).toEqual([
    ...expected,
  ])
  await expect(exportPages(file("scan"), [2], false)).rejects.toThrow("invalid")
})

test("extracts a readable page without decoding an unselected damaged page", async () => {
  const input = Uint8Array.from(fixture("scan"))
  const view = new DataView(input.buffer)
  const first = view.getUint32(4, true)
  const second = view.getUint32(
    first + 2 + view.getUint16(first, true) * 12,
    true
  )
  const entries = Array.from(
    { length: view.getUint16(second, true) },
    (_, index) => second + 2 + 12 * index
  )
  const stripOffset = entries.find(
    (entry) => view.getUint16(entry, true) === 273
  )!
  view.setUint32(stripOffset + 8, input.length + 100_000, true)
  const damaged = new File([input], "damaged.tif")

  const recovered = await exportPages(damaged, [0], false)
  expect(describe(new Uint8Array(await recovered.arrayBuffer()))).toEqual([
    describe(fixture("scan"))[0],
  ])
  await expect(exportPages(damaged, [1], false)).rejects.toThrow(
    /TIFF|strip|read/i
  )
})
