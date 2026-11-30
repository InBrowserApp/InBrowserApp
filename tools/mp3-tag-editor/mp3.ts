import { BlobSource, Input, MP3 } from "mediabunny"
import MP3Tag from "mp3tag.js"

import { fieldNames } from "./mp3-fields"
import type { Fields } from "./mp3-fields"

type Tags = Awaited<ReturnType<typeof MP3Tag.readBlob>>
type Picture = {
  format: string
  type: number
  description: string
  data: number[]
}

const framesByField = {
  title: "TIT2",
  artist: "TPE1",
  album: "TALB",
  albumArtist: "TPE2",
  track: "TRCK",
  year: "TYER",
  genre: "TCON",
} as const

function readFields(tags: Tags): Fields {
  return {
    title: tags.title,
    artist: tags.artist,
    album: tags.album,
    albumArtist: tags.v2?.TPE2 ?? "",
    track: tags.v2?.TRCK ?? tags.track,
    year: tags.year,
    genre: tags.genre,
  }
}

function coverIndex(pictures: Picture[]) {
  const front = pictures.findIndex((picture) => picture.type === 3)
  return front === -1
    ? pictures.findIndex((picture) => picture.type === 0)
    : front
}

function readCover(picture: Picture | undefined) {
  if (!picture || !/^image\/(jpeg|png|gif|webp|bmp)$/i.test(picture.format))
    return null
  return new Blob([Uint8Array.from(picture.data)], { type: picture.format })
}

export async function readMp3(file: File) {
  const input = new Input({ formats: [MP3], source: new BlobSource(file) })
  try {
    if (!(await input.getPrimaryAudioTrack()))
      throw new Error("Audio track not found")
  } finally {
    input.dispose()
  }

  const header = new Uint8Array(await file.slice(0, 10).arrayBuffer())
  const hasId3 = header[0] === 0x49 && header[1] === 0x44 && header[2] === 0x33
  if (hasId3 && header[3] === 2) throw new Error("Unsupported ID3 version")

  const tags = await MP3Tag.readBlob(file, { unsupported: true })
  const version = tags.v2Details?.version[0] === 4 ? 4 : 3
  const footer = version === 4 && (header[5]! & 0x10) !== 0 ? 10 : 0
  const audioStart = tags.v2Details ? 10 + tags.v2Details.size + footer : 0
  const legacySize = tags.v1 ? 128 : 0
  const audio = file.slice(audioStart, file.size - legacySize)
  const fields = readFields(tags)
  const pictures = tags.v2?.APIC ?? []
  const index = coverIndex(pictures)

  return {
    fields,
    cover: readCover(pictures[index]),
    hasCover: index !== -1,
    async save(updated: Fields, cover: Blob | null | undefined) {
      const v1 = tags.v1 ? { ...tags.v1 } : undefined
      const v2 = { ...tags.v2 }
      for (const field of fieldNames) {
        const value = updated[field]
        if (tags.v2 && value === fields[field]) continue
        const frame =
          field === "year" && version === 4 ? "TDRC" : framesByField[field]
        if (value) v2[frame] = value
        else delete v2[frame]
        if (frame === "TDRC") delete v2.TYER
        if (v1 && field !== "albumArtist") v1[field] = value
      }

      if (cover !== undefined) {
        const updatedPictures = pictures.filter(
          (_, position) => position !== index
        )
        if (cover) {
          updatedPictures.unshift({
            format: cover.type,
            type: 3,
            description: "",
            data: Array.from(new Uint8Array(await cover.arrayBuffer())),
          })
        }
        if (updatedPictures.length) v2.APIC = updatedPictures
        else delete v2.APIC
      }

      // Encode only the tags. Reuse a Blob slice of the original MP3 bitstream.
      const metadata = MP3Tag.writeBuffer(
        new ArrayBuffer(0),
        { ...tags, v1, v2 },
        {
          id3v1: { include: Boolean(v1) },
          // The writer's tag-size field excludes its optional padding.
          id3v2: { version, encoding: "utf-16", unsupported: true, padding: 0 },
        }
      )
      const bytes =
        metadata instanceof ArrayBuffer
          ? new Uint8Array(metadata)
          : Uint8Array.from(metadata)
      const tagEnd = bytes.length - legacySize
      return new Blob(
        [bytes.subarray(0, tagEnd), audio, bytes.subarray(tagEnd)],
        { type: "audio/mpeg" }
      )
    },
  }
}

export type Mp3 = Awaited<ReturnType<typeof readMp3>>
