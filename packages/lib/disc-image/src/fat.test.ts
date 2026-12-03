import { expect, test } from "vitest"
import { openFloppyImage } from "./index"

const sector = 512
const encode = new TextEncoder()

function disk(fat16 = false) {
  const clusters = fat16 ? 4200 : 20
  const fatSectors = fat16 ? 17 : 1
  const root = (1 + fatSectors) * sector
  const data = root + sector
  const bytes = new Uint8Array(data + clusters * sector)
  const view = new DataView(bytes.buffer)
  view.setUint16(11, sector, true)
  view.setUint8(13, 1)
  view.setUint16(14, 1, true)
  view.setUint8(16, 1)
  view.setUint16(17, 16, true)
  view.setUint16(19, bytes.length / sector, true)
  view.setUint16(22, fatSectors, true)

  function setCluster(cluster: number, value: number) {
    if (fat16) {
      view.setUint16(sector + cluster * 2, value, true)
    } else {
      const pos = sector + cluster + (cluster >>> 1)
      const prev = view.getUint16(pos, true)
      view.setUint16(
        pos,
        cluster & 1 ? (value << 4) | (prev & 0xf) : (prev & 0xf000) | value,
        true
      )
    }
  }

  function entry(pos: number, name: string, attr = 0, cluster = 0, size = 0) {
    bytes.set(encode.encode(name.padEnd(11)), pos)
    view.setUint8(pos + 11, attr)
    view.setUint16(pos + 26, cluster, true)
    view.setUint32(pos + 28, size, true)
  }

  function longEntry(pos: number, name: string, short: string) {
    let checksum = 0
    for (const char of encode.encode(short)) {
      checksum = (((checksum >>> 1) | (checksum << 7)) + char) & 0xff
    }
    view.setUint8(pos, 0x41)
    view.setUint8(pos + 11, 0x0f)
    view.setUint8(pos + 13, checksum)
    const fields = [1, 3, 5, 7, 9, 14, 16, 18, 20, 22, 24, 28, 30]
    fields.forEach((offset, index) => {
      view.setUint16(
        pos + offset,
        index < name.length
          ? name.charCodeAt(index)
          : index === name.length
            ? 0
            : 0xffff,
        true
      )
    })
  }

  return {
    bytes,
    view,
    root,
    data,
    open: () => openFloppyImage(new Blob([bytes])),
    end: fat16 ? 0xffff : 0xfff,
    setCluster,
    entry,
    longEntry,
  }
}

test.each([false, true])(
  "reads filenames, subdirectories, and fragmented files (FAT16: %s)",
  async (fat16) => {
    const { bytes, root, data, open, entry, longEntry, end, setCluster } =
      disk(fat16)
    entry(root, "FIELD ARCH", 0x08)
    entry(root + 32, "NOTES", 0x10, 2)
    entry(root + 64, "DELETED TXT")
    bytes[root + 64] = 0xe5
    entry(root + 96, "CAFE    TXT")
    bytes[root + 99] = 0x90
    bytes[root + 108] = 0x18
    entry(root + 128, "EDGE    TXT")
    bytes[root + 132] = 0xff
    entry(data, ".", 0x10, 2)
    entry(data + 32, "..", 0x10)
    longEntry(data + 64, "été ancien", "ETE_ANC BIN")
    entry(data + 96, "ETE_ANC BIN", 0, 3, 515)
    setCluster(2, end)
    setCluster(3, 5)
    setCluster(5, end)
    bytes.fill(65, data + sector, data + sector * 2)
    bytes.set(encode.encode("end"), data + sector * 3)

    const volume = await open()
    expect(volume.label).toBe("FIELD ARCH")
    const [folder, empty, ...others] = await volume.root.list()
    expect(others.map(({ name }) => name)).toEqual(["EDGE\u00a0.TXT"])
    expect(empty?.name).toBe("café.txt")
    if (empty?.kind !== "file" || folder?.kind !== "folder")
      throw new Error("Expected a directory and a file")
    expect((await empty.download()).size).toBe(0)
    const [file] = await folder.list()
    if (file?.kind !== "file") throw new Error("Expected a file")
    expect(file.name).toBe("été ancien")
    expect(await (await file.download()).text()).toBe("A".repeat(512) + "end")
  }
)

test("falls back to the short filename when a VFAT checksum is wrong", async () => {
  const { root, open, entry, longEntry } = disk()
  longEntry(root, "Wrong name", "OTHER   TXT")
  entry(root + 32, "RIGHT   TXT")
  const volume = await open()
  expect((await volume.root.list()).map(({ name }) => name)).toEqual([
    "RIGHT.TXT",
  ])
})

test("reports cyclic and short cluster chains without losing the root listing", async () => {
  const { root, open, entry, end, setCluster } = disk()
  entry(root, "LOOP    BIN", 0, 2, 513)
  entry(root + 32, "SHORT   BIN", 0, 3, 513)
  setCluster(2, 2)
  setCluster(3, end)
  const volume = await open()
  const entries = await volume.root.list()
  expect(entries).toHaveLength(2)
  for (const file of entries) {
    if (file.kind !== "file") throw new Error("Expected a file")
    await expect(file.download()).rejects.toMatchObject({
      code: "invalidImage",
    })
  }
})

test.each([0, 0xff0, 0xff7])(
  "rejects a final cluster marked free, reserved, or bad (%i)",
  async (value) => {
    const { root, open, entry, setCluster } = disk()
    entry(root, "STALE   BIN", 0, 2, 1)
    setCluster(2, value)
    const volume = await open()
    const [file] = await volume.root.list()
    if (file?.kind !== "file") throw new Error("Expected a file")
    await expect(file.download()).rejects.toMatchObject({
      code: "invalidImage",
    })
  }
)

test("rejects other filesystems and a truncated FAT image", async () => {
  await expect(
    openFloppyImage(new Blob([new Uint8Array(512)]))
  ).rejects.toMatchObject({
    code: "unsupportedFilesystem",
  })
  const { bytes } = disk()
  await expect(
    openFloppyImage(new Blob([bytes.slice(0, sector)]))
  ).rejects.toMatchObject({
    code: "invalidImage",
  })
})
