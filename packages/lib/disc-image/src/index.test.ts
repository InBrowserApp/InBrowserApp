import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { crc32, gunzipSync } from "node:zlib"
import { describe, expect, test, vi } from "vitest"

import { openDiscImage, prepareIszIso } from "./index"
import { openIsz } from "./isz"
import { blobSource } from "./source"

import type { DiscFile, DiscFolder } from "./index"

async function fixture(name: string) {
  const path = join(__dirname, "..", "fixtures", `${name}.gz`)
  return new Uint8Array(gunzipSync(await readFile(path)))
}

const fileText = "Files from an optical disc image.\n"

describe("optical disc images", () => {
  test.each([
    ["iso9660.iso", "DOCS", "GUIDE.TXT"],
    ["joliet.iso", "Documentation", "資料 guide.txt"],
    ["udf.iso", "資料", "光盤 guide.txt"],
    ["joliet.isz", "Documentation", "資料 guide.txt"],
  ])("lists and downloads from %s", async (name, folderName, fileName) => {
    const image = await openDiscImage(new Blob([await fixture(name)]))
    const root = await image.root.list()
    const directory = root.find(
      (entry) => entry.name === folderName
    ) as DiscFolder
    expect(directory.kind).toBe("folder")
    const entries = await directory.list()
    expect(entries).toHaveLength(1)
    const entry = entries[0] as DiscFile
    expect(entry).toMatchObject({
      name: fileName,
      kind: "file",
      size: fileText.length,
    })
    expect(await (await entry.download()).text()).toBe(fileText)
  })

  test("follows Rock Ridge directory relocation and continuation records", async () => {
    const image = await openDiscImage(
      new Blob([await fixture("rock-ridge.iso")])
    )
    let directory = image.root
    for (let number = 1; number <= 11; number++) {
      const entries = await directory.list()
      directory = entries.find(
        (entry) => entry.name === `Directory ${number}`
      ) as DiscFolder
      expect(directory.kind).toBe("folder")
    }
    const [file] = (await directory.list()) as DiscFile[]
    expect(file?.name).toBe(
      `A-very-long-Rock-Ridge-filename-${"a".repeat(120)}.txt`
    )
    expect(await (await file!.download()).text()).toBe(fileText)
  })

  test("decompresses stored, zero, zlib and bzip2 blocks byte for byte", async () => {
    const expected = await fixture("joliet.iso")
    const compressed = await fixture("joliet.isz")
    const source = await openIsz(blobSource(new Blob([compressed])))
    expect(
      new Uint8Array(await (await source.blob(0, source.size)).arrayBuffer())
    ).toEqual(expected)
  })

  test("extracts file units without including their interleave gap", async () => {
    const image = await openDiscImage(
      new Blob([await fixture("interleaved.iso")])
    )
    const [entry] = (await image.root.list()) as DiscFile[]
    const result = await (await entry!.download()).text()
    expect(result).toBe("A".repeat(2048) + "C".repeat(2048))
  })

  test("reports unsupported ISZ encryption and malformed images", async () => {
    const bytes = await fixture("joliet.isz")
    bytes[16] = 1
    await expect(openDiscImage(new Blob([bytes]))).rejects.toMatchObject({
      code: "unsupportedIsz",
    })
    await expect(openDiscImage(new Blob(["invalid"]))).rejects.toMatchObject({
      code: "invalidImage",
    })
    await expect(
      openDiscImage(new Blob([new Uint8Array(50 * 2048)]))
    ).rejects.toMatchObject({
      code: "unsupportedFilesystem",
    })
  })
})

test("streams all ISZ blocks into the original ISO with the correct filename", async () => {
  const original = await fixture("joliet.iso")
  const isz = new File([await fixture("joliet.isz")], "Archive.ISZ")
  const output = await prepareIszIso(isz)
  expect(output).toMatchObject({
    name: "Archive.iso",
    size: original.length,
    hasOtherTracks: false,
  })
  expect(
    new Uint8Array(await new Response(output.stream()).arrayBuffer())
  ).toEqual(original)
})

function storedIszHeader(original: Uint8Array, length: 48 | 64) {
  const header = new Uint8Array(length)
  header.set(new Uint8Array([0x49, 0x73, 0x5a, 0x21, length, 1]))
  const view = new DataView(header.buffer)
  view.setUint16(10, 2048, true)
  view.setUint32(12, original.length / 2048, true)
  view.setUint32(25, 1, true)
  view.setUint32(29, original.length, true)
  view.setUint32(43, length, true)
  if (length === 64) view.setUint32(48, ~crc32(original), true)
  return header
}

test.each([48, 64] as const)(
  "converts a stored ISZ with a %i-byte header",
  async (length) => {
    const original = await fixture("joliet.iso")
    const header = storedIszHeader(original, length)
    const output = await prepareIszIso(
      new File([header, original], "Stored.isz")
    )
    expect(
      new Uint8Array(await new Response(output.stream()).arrayBuffer())
    ).toEqual(original)
  }
)

test("rejects corruption before closing a checksummed ISO output", async () => {
  const original = await fixture("joliet.iso")
  const header = storedIszHeader(original, 64)
  original[0] = 42
  const output = await prepareIszIso(
    new File([header, original], "Corrupt.isz")
  )
  const close = vi.fn()
  await expect(
    output.stream().pipeTo(new WritableStream({ close }))
  ).rejects.toMatchObject({
    code: "invalidImage",
  })
  expect(close).not.toHaveBeenCalled()
})

test("rejects unknown ISZ versions", async () => {
  const original = await fixture("joliet.iso")
  const header = storedIszHeader(original, 48)
  header[5] = 2
  await expect(
    prepareIszIso(new File([header, original], "Unknown.isz"))
  ).rejects.toMatchObject({
    code: "invalidImage",
  })
})

test("validates the segment table's start block and data offset", async () => {
  const original = await fixture("joliet.iso")
  const header = storedIszHeader(original, 48)
  const dataStart = 48 + 24
  const headerView = new DataView(header.buffer)
  headerView.setUint32(39, 48, true)
  headerView.setUint32(43, dataStart, true)
  function segment(firstBlock: number, start: number) {
    const bytes = new Uint8Array(24)
    const view = new DataView(bytes.buffer)
    view.setBigUint64(0, BigInt(original.length), true)
    view.setUint32(8, 1, true)
    view.setUint32(12, firstBlock, true)
    view.setUint32(16, start, true)
    const key = [0xb6, 0x8c, 0xa5, 0xde]
    return bytes.map((byte, index) => byte ^ key[index % key.length]!)
  }
  const output = await prepareIszIso(
    new File([header, segment(0, dataStart), original], "One.isz")
  )
  expect(
    new Uint8Array(await new Response(output.stream()).arrayBuffer())
  ).toEqual(original)
  for (const invalid of [segment(1, dataStart), segment(0, 0)]) {
    await expect(
      prepareIszIso(new File([header, invalid, original], "Broken.isz"))
    ).rejects.toMatchObject({ code: "invalidImage" })
  }
})

test("recognizes implicit split declarations in ISZ headers", async () => {
  const original = await fixture("joliet.iso")
  const header = storedIszHeader(original, 48)
  new DataView(header.buffer).setBigUint64(17, 4096n, true)
  await expect(
    prepareIszIso(new File([header, original], "Split.isz"))
  ).rejects.toMatchObject({ code: "unsupportedIsz" })
})
