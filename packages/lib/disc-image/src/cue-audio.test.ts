import { expect, test } from "vitest"
import { MissingCueFiles, openCueAudio } from "./index"

const sector = 2352
const cue = (text: string) => new File([text], "album.cue")
const bin = (name: string, ...contents: number[]) =>
  new File(
    contents.map((byte) => new Uint8Array(sector).fill(byte)),
    name
  )

test("builds a PCM WAVE from a mixed-mode image without playing data or pregaps", async () => {
  const result = await openCueAudio(
    [bin("Album.bin", 1, 1, 2, 3, 4, 4, 5, 6)],
    cue(`
TITLE "Album"
PERFORMER "Band"
FILE "folder\\ALBUM.BIN" BINARY
  TRACK 01 MODE1/2352
    INDEX 01 00:00:00
  TRACK 02 AUDIO
    TITLE "Song A"
    INDEX 00 00:00:02
    INDEX 01 00:00:03
  TRACK 03 AUDIO
    PERFORMER "Guest"
    INDEX 00 00:00:06
    INDEX 01 00:00:07
`)
  )
  expect(result).toMatchObject({
    kind: "ready",
    title: "Album",
    performer: "Band",
    tracks: [
      { number: 2, title: "Song A", duration: 3 / 75 },
      { number: 3, performer: "Guest", duration: 1 / 75 },
    ],
  })
  if (result.kind !== "ready") throw new Error(result.kind)

  const wave = result.tracks[0]!.wave()
  const bytes = await wave.arrayBuffer()
  const header = new DataView(bytes)
  expect(wave.type).toBe("audio/wav")
  expect(header.getUint32(0)).toBe(0x52494646)
  expect(header.getUint32(4, true)).toBe(bytes.byteLength - 8)
  expect(header.getUint16(22, true)).toBe(2)
  expect(header.getUint32(24, true)).toBe(44100)
  expect(header.getUint16(34, true)).toBe(16)
  expect(header.getUint32(40, true)).toBe(3 * sector)
  expect(new Uint8Array(bytes).slice(44)).toEqual(
    new Uint8Array(3 * sector).fill(3).fill(4, sector)
  )
})

test("resolves indexes relative to each BIN and requires only audio companions", async () => {
  const sheet = cue(`
FILE data.bin BINARY
  TRACK 01 MODE1/2048
    INDEX 01 00:00:00
file\tA  File.bin\tBINARY
  TRACK 02 AUDIO
    INDEX 01 00:00:00
FILE b.bin BINARY
  TRACK 03 AUDIO
    INDEX 01 00:00:01
`)
  await expect(openCueAudio([bin("a  file.bin", 1)], sheet)).rejects.toEqual(
    new MissingCueFiles(["b.bin"])
  )
  const disc = await openCueAudio(
    [bin("a  file.bin", 1), bin("b.bin", 2, 3, 4)],
    sheet
  )
  expect(disc).toMatchObject({
    kind: "ready",
    tracks: [
      { number: 2, duration: 1 / 75 },
      { number: 3, duration: 2 / 75 },
    ],
  })
})

test("distinguishes data-only images, unsupported audio files, and invalid track ranges", async () => {
  const intro = 'FILE "album.bin" BINARY\n'
  await expect(
    openCueAudio([], cue(intro + "TRACK 01 MODE1/2048\nINDEX 01 00:00:00"))
  ).resolves.toEqual({ kind: "noAudio" })
  await expect(
    openCueAudio(
      [],
      cue('FILE "album.wav" WAVE\nTRACK 01 AUDIO\nINDEX 01 00:00:00')
    )
  ).resolves.toEqual({ kind: "unsupportedAudio" })
  await expect(
    openCueAudio(
      [bin("album.bin", 1)],
      cue(intro + "TRACK 01 AUDIO\nINDEX 01 00:00:01")
    )
  ).rejects.toMatchObject({ code: "invalidImage" })
})
