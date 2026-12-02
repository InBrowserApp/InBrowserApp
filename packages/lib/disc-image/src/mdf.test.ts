import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { gunzipSync } from "node:zlib"
import { expect, test } from "vitest"

import { openMdfImage } from "./mdf"

import type { DiscFile, DiscVolume } from "./source"

async function iso() {
  return new Uint8Array(
    gunzipSync(
      await readFile(join(__dirname, "..", "fixtures", "joliet.iso.gz"))
    )
  )
}

function raw(
  image: Uint8Array,
  stride: 2352 | 2448,
  pregap: number,
  mode: 1 | 2
) {
  const sectors = image.length / 2048
  const output = new Uint8Array((sectors + pregap) * stride)
  for (let index = 0; index < sectors; index++) {
    const offset = (index + pregap) * stride
    output.fill(255, offset + 1, offset + 11)
    output[offset + 15] = mode
    output.set(
      image.subarray(index * 2048, (index + 1) * 2048),
      offset + (mode === 1 ? 16 : 24)
    )
    output.fill(0xac, offset + stride - 96, offset + stride)
  }
  return output
}

function mds(sectors: number, pregap: number, stride: number) {
  const bytes = new Uint8Array(88 + 24 + 160 + 8)
  bytes.set(new TextEncoder().encode("MEDIA DESCRIPTOR"))
  bytes[16] = 1
  const view = new DataView(bytes.buffer)
  view.setUint16(20, 1, true)
  view.setUint32(80, 88, true)
  bytes[98] = 2
  view.setUint32(108, 112, true)
  bytes[112] = 0xa9
  bytes[116] = 1
  const track = 192
  bytes[track] = 0xaa
  bytes[track + 1] = stride === 2448 ? 8 : 0
  bytes[track + 4] = 2
  view.setUint32(track + 12, 272, true)
  view.setUint16(track + 16, stride, true)
  view.setBigUint64(track + 36, BigInt(pregap * stride), true)
  view.setUint32(track + 44, 1, true)
  view.setUint32(276, sectors, true)
  return new Blob([bytes])
}

const sample = {
  name: "資料 guide.txt",
  text: "Files from an optical disc image.\n",
}

async function readSample(volume: DiscVolume) {
  const directory = (await volume.root.list()).find(
    (entry) => entry.name === "Documentation"
  )
  if (directory?.kind !== "folder")
    throw new Error("Documentation folder missing")
  const [file] = (await directory.list()) as DiscFile[]
  return { name: file!.name, text: await (await file!.download()).text() }
}

test("opens a standalone cooked data MDF", async () => {
  expect(await readSample(await openMdfImage(new Blob([await iso()])))).toEqual(
    sample
  )
})

test.each([2352, 2448] as const)(
  "reads standalone ISO data in %i-byte sectors",
  async (stride) => {
    const image = await iso()
    expect(
      await readSample(await openMdfImage(new Blob([raw(image, stride, 0, 1)])))
    ).toEqual(sample)
  }
)

test("handles a standalone Mode 2 Form 1 MDF", async () => {
  const image = await iso()
  expect(
    await readSample(await openMdfImage(new Blob([raw(image, 2352, 0, 2)])))
  ).toEqual(sample)
})

test("uses the MDS track offsets and skips the preceding audio track", async () => {
  const image = await iso()
  const mdfFile = new Blob([raw(image, 2448, 10, 1)])
  const descriptor = mds(image.length / 2048, 10, 2448)
  await expect(openMdfImage(mdfFile)).rejects.toMatchObject({
    code: "unsupportedFilesystem",
  })
  expect(await readSample(await openMdfImage(mdfFile, descriptor))).toEqual(
    sample
  )
})

test("reports a mismatched descriptor or unsupported MDF data", async () => {
  const bad = new Blob([new Uint8Array(4096)])
  await expect(
    openMdfImage(bad, new Blob(["not an MDS"]))
  ).rejects.toMatchObject({ code: "invalidImage" })
  await expect(openMdfImage(bad)).rejects.toMatchObject({
    code: "unsupportedFilesystem",
  })
})

test("opens the latest ISO session using disc-absolute file extents", async () => {
  async function fixture(extension: string) {
    const path = join(
      __dirname,
      "..",
      "fixtures",
      `multi-session.${extension}.gz`
    )
    return new Blob([new Uint8Array(gunzipSync(await readFile(path)))])
  }
  const volume = await openMdfImage(await fixture("mdf"), await fixture("mds"))
  const [entry] = (await volume.root.list()) as DiscFile[]
  expect(volume.label).toBe("SECOND")
  expect(entry?.name).toBe("SECOND.TXT")
  expect(await (await entry!.download()).text()).toBe("SECOND here")
})
