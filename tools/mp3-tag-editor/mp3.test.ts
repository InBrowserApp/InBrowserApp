import MP3Tag from "mp3tag.js"
import { expect, it } from "vitest"

import { readMp3 } from "./mp3"

const frames = new Uint8Array(417 * 4)
for (let index = 0; index < 4; index++) {
  frames.set([0xff, 0xfb, 0x90, 0x64], index * 417)
  frames[(index + 1) * 417 - 1] = index
}
const blank = {
  title: "",
  artist: "",
  album: "",
  year: "",
  track: "",
  comment: "",
  genre: "",
}
const front = {
  format: "image/jpeg",
  type: 3,
  description: "",
  data: [1, 2, 3],
}
const back = {
  format: "image/jpeg",
  type: 4,
  description: "back",
  data: [4, 5, 6],
}

function tagsBytes(
  tags: Parameters<typeof MP3Tag.writeBuffer>[1],
  version: 3 | 4,
  legacy = false
) {
  const bytes = MP3Tag.writeBuffer(new ArrayBuffer(0), tags, {
    id3v1: { include: legacy },
    id3v2: { version, unsupported: true, encoding: "utf-16", padding: 0 },
  })
  return bytes instanceof ArrayBuffer
    ? new Uint8Array(bytes)
    : Uint8Array.from(bytes)
}

function file(parts: BlobPart[]) {
  return new File(parts, "track.mp3", { type: "audio/mpeg" })
}

async function unchangedAudio(output: Blob) {
  const tags = await MP3Tag.readBlob(output)
  const data = output.slice(
    10 + tags.v2Details!.size,
    output.size - (tags.v1 ? 128 : 0)
  )
  expect(data.size).toBe(frames.length)
  expect(new Uint8Array(await data.arrayBuffer())).toEqual(frames)
  return tags
}

it("creates ID3 tags for an untagged file while retaining the encoded MP3 frames", async () => {
  const input = await readMp3(file([frames]))
  expect(input.fields.title).toBe("")
  expect(input.cover).toBeNull()
  const output = await input.save(
    { ...input.fields, title: "曲名", artist: "Example Artist" },
    undefined
  )
  const updated = await unchangedAudio(output)
  expect(updated.title).toBe("曲名")
  expect(updated.artist).toBe("Example Artist")
  expect(updated.v2Details?.version[0]).toBe(3)
})

it("updates v2.4 tags, keeps custom frames and the back cover, and strips the old tag footer", async () => {
  const tag = tagsBytes(
    {
      ...blank,
      v2: {
        TIT2: "Existing",
        TRCK: "2/10",
        TDRC: "2018",
        TXXX: [{ description: "extra", text: "Keep" }],
        APIC: [front, back],
      },
    },
    4
  )
  tag[5]! |= 0x10
  const footer = tag.slice(0, 10)
  footer.set([0x33, 0x44, 0x49])
  const input = await readMp3(file([tag, footer, frames]))
  expect(input.fields.title).toBe("Existing")
  expect(input.fields.track).toBe("2/10")
  expect(input.cover).toBeInstanceOf(Blob)
  expect((input.cover as Blob).size).toBe(front.data.length)
  const fresh = new Blob([Uint8Array.of(10, 20, 30)], { type: "image/png" })
  const saved = await input.save(
    { ...input.fields, title: "", albumArtist: "Album Band", year: "2023" },
    fresh
  )
  const updated = await unchangedAudio(saved)
  expect(updated.title).toBe("")
  expect(updated.v2?.TPE2).toBe("Album Band")
  expect(updated.year).toBe("2023")
  expect(updated.v2?.TRCK).toBe("2/10")
  expect(updated.v2?.TXXX).toEqual([{ description: "extra", text: "Keep" }])
  expect(updated.v2?.APIC).toEqual([
    { format: "image/png", type: 3, description: "", data: [10, 20, 30] },
    back,
  ])

  const reopened = await readMp3(file([saved]))
  const removed = await unchangedAudio(
    await reopened.save(reopened.fields, null)
  )
  expect(removed.v2?.APIC).toEqual([back])
})

it("migrates legacy ID3v1 values to ID3v2 while preserving the legacy comment", async () => {
  const tail = tagsBytes(
    {
      ...blank,
      v1: {
        ...blank,
        title: "Old",
        artist: "Artist",
        comment: "A comment",
        genre: "Rock",
      },
    },
    3,
    true
  )
  const input = await readMp3(file([frames, tail]))
  const output = await input.save({ ...input.fields, title: "New" }, undefined)
  const updated = await unchangedAudio(output)
  expect(updated.v2?.TIT2).toBe("New")
  expect(updated.v1?.title).toBe("New")
  expect(updated.v1?.comment).toBe("A comment")
  expect(updated.artist).toBe("Artist")
})

it("rejects a non-MP3 and the older ID3 version whose picture format is unsupported", async () => {
  await expect(readMp3(file(["Not MPEG"]))).rejects.toThrow(
    "Input has an unsupported or unrecognizable format."
  )
  const id3v22 = Uint8Array.of(0x49, 0x44, 0x33, 2, 0, 0, 0, 0, 0, 0)
  await expect(readMp3(file([id3v22, frames]))).rejects.toThrow(
    "Unsupported ID3 version"
  )
})
