import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { gunzipSync } from "node:zlib"
import { describe, expect, test } from "vitest"

import { openDiscImage } from "./index"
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
