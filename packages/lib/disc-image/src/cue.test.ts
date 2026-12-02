import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { gunzipSync } from "node:zlib"
import { expect, test } from "vitest"

import { openCueImage, prepareCueIso } from "./cue"
import { resumeCueSelection, selectCueFiles } from "./cue-selection"
import type { DiscFile, DiscVolume } from "./source"

async function isoBytes() {
  return new Uint8Array(
    gunzipSync(
      await readFile(join(__dirname, "..", "fixtures", "joliet.iso.gz"))
    )
  )
}

async function firstSample(volume: DiscVolume) {
  const folder = (await volume.root.list()).find(
    ({ name }) => name === "Documentation"
  )
  if (folder?.kind !== "folder") throw new Error("Documentation folder missing")
  const [entry] = (await folder.list()) as DiscFile[]
  return { name: entry!.name, text: await (await entry!.download()).text() }
}

const sample = {
  name: "資料 guide.txt",
  text: "Files from an optical disc image.\n",
}

test("opens a standalone BIN containing 2048-byte sectors", async () => {
  const file = new File([await isoBytes()], "disc.bin")
  expect(await firstSample(await openCueImage([file]))).toEqual(sample)
})

test("matches a CUE companion's basename without requiring separate audio files", async () => {
  const bin = new File([await isoBytes()], "disc data.bin")
  const cue = new Blob([
    `FILE "Audio.wav" WAVE
  TRACK 01 AUDIO
    INDEX 01 00:00:00
FILE "Files\\Disc Data.BIN" BINARY
  TRACK 02 MODE1/2048
    INDEX 01 00:00:00
`,
  ])
  expect(await firstSample(await openCueImage([bin], cue))).toEqual(sample)
})

test("reports each missing data file listed in the CUE sheet", async () => {
  const cue = new Blob([
    `FILE "First disc.bin" BINARY
  TRACK 01 MODE1/2048
    INDEX 01 00:00:00
FILE "second.bin" BINARY
  TRACK 02 MODE1/2048
    INDEX 01 00:00:00
`,
  ])
  await expect(openCueImage([], cue)).rejects.toMatchObject({
    filenames: ["First disc.bin", "second.bin"],
  })
  const file = new File([await isoBytes()], "First Disc.bin")
  await expect(openCueImage([file], cue)).rejects.toMatchObject({
    filenames: ["second.bin"],
  })
})

test("uses each FILE's mixed sector strides and excludes pregaps from its data tracks", async () => {
  const volume = await isoBytes()
  const frames = 3 + volume.length / 2048
  const bin = new File(
    [new Uint8Array(2 * 2352 + 2048), volume, new Uint8Array(3 * 2352)],
    "mix.bin"
  )
  const cue = new Blob([
    `FILE "mix.bin" BINARY
  TRACK 01 AUDIO
    INDEX 01 00:00:00
  TRACK 02 MODE1/2048
    INDEX 00 00:00:02
    INDEX 01 00:00:03
  TRACK 03 AUDIO
    INDEX 00 00:00:${String(frames).padStart(2, "0")}
    INDEX 01 00:00:${String(frames + 1).padStart(2, "0")}
`,
  ])
  expect(await firstSample(await openCueImage([bin], cue))).toEqual(sample)
})

test("rejects invalid track positions and audio-only media", async () => {
  const invalid = new Blob([
    'FILE "unused.bin" BINARY\nTRACK 01 MODE1/2048\nINDEX 01 00:00:75',
  ])
  await expect(openCueImage([], invalid)).rejects.toMatchObject({
    code: "invalidImage",
  })
  const audio = new Blob([
    'FILE "audio.bin" BINARY\nTRACK 01 AUDIO\nINDEX 01 00:00:00',
  ])
  await expect(openCueImage([], audio)).rejects.toMatchObject({
    code: "unsupportedFilesystem",
  })
})

test("opens MOTOROLA data files and accounts for CD+G sector strides", async () => {
  const data = new File([new Uint8Array(2448), await isoBytes()], "disc.bin")
  const cue = new Blob([
    `FILE "disc.bin" MOTOROLA
  TRACK 01 CDG
    INDEX 01 00:00:00
  TRACK 02 MODE2/2048
    INDEX 01 00:00:01
`,
  ])
  expect(await firstSample(await openCueImage([data], cue))).toEqual(sample)
})

test("rejects companion name collisions instead of opening the wrong data", async () => {
  const data = new File([await isoBytes()], "disc.bin")
  const collision = new Blob([
    `FILE "one/disc.bin" BINARY
  TRACK 01 MODE1/2048
    INDEX 01 00:00:00
FILE "two/disc.bin" BINARY
  TRACK 02 MODE1/2048
    INDEX 01 00:00:00
`,
  ])
  await expect(openCueImage([data], collision)).rejects.toMatchObject({
    code: "invalidImage",
  })
})

test("converts a standalone BIN to an identically sized and named ISO", async () => {
  const data = await isoBytes()
  const image = new File([data], "Backup.BIN")
  const result = await prepareCueIso([image])
  expect(result).toMatchObject({
    name: "Backup.iso",
    size: data.length,
    hasOtherTracks: false,
  })
  expect(
    new Uint8Array(await new Response(result.stream()).arrayBuffer())
  ).toEqual(data)
})

test("converts only the CUE data track between audio and pregap bytes", async () => {
  const data = await isoBytes()
  const frames = 3 + data.length / 2048
  const bin = new File(
    [new Uint8Array(2 * 2352 + 2048), data, new Uint8Array(2352)],
    "Mixed.bin"
  )
  const cue = new File(
    [
      `FILE "Mixed.bin" BINARY
  TRACK 01 AUDIO
    INDEX 01 00:00:00
  TRACK 02 MODE1/2048
    INDEX 00 00:00:02
    INDEX 01 00:00:03
  TRACK 03 AUDIO
    INDEX 01 00:00:${String(frames).padStart(2, "0")}
`,
    ],
    "Mixed Media.cue"
  )
  const result = await prepareCueIso([bin], cue)
  expect(result).toMatchObject({
    name: "Mixed Media.iso",
    hasOtherTracks: true,
  })
  expect(
    new Uint8Array(await new Response(result.stream()).arrayBuffer())
  ).toEqual(data)
})

test("reports audio-only CUE media and missing data BINs", async () => {
  const audio = new File(
    ['FILE "audio.bin" BINARY\nTRACK 01 AUDIO\nINDEX 01 00:00:00'],
    "Music.cue"
  )
  await expect(prepareCueIso([], audio)).rejects.toMatchObject({
    code: "unsupportedFilesystem",
  })
  const missing = new File(
    ['FILE "data.bin" BINARY\nTRACK 01 MODE1/2048\nINDEX 01 00:00:00'],
    "Data.cue"
  )
  await expect(prepareCueIso([], missing)).rejects.toMatchObject({
    filenames: ["data.bin"],
  })
})

function rawMode2(data: Uint8Array) {
  const sectors = data.length / 2048
  const raw = new Uint8Array(sectors * 2352)
  for (let sector = 0; sector < sectors; sector++) {
    const offset = sector * 2352
    raw.fill(255, offset + 1, offset + 11)
    raw[offset + 15] = 2
    raw.set(data.subarray(sector * 2048, (sector + 1) * 2048), offset + 24)
  }
  return raw
}

test("converts raw Mode 2 Form 1 BIN sectors to identical ISO bytes", async () => {
  const data = await isoBytes()
  const raw = rawMode2(data)
  const result = await prepareCueIso([new File([raw], "Raw XA.bin")])
  expect(
    new Uint8Array(await new Response(result.stream()).arrayBuffer())
  ).toEqual(data)
})

test("uses the first CUE session's explicit lead-out and leaves out the gap", async () => {
  const data = await isoBytes()
  const frames = data.length / 2048
  const bin = new File(
    [data, new Uint8Array(4096).fill(137), data],
    "Session.bin"
  )
  const cue = new File(
    [
      `FILE "Session.bin" BINARY
  TRACK 01 MODE1/2048
    INDEX 01 00:00:00
  REM LEAD-OUT 00:00:${String(frames).padStart(2, "0")} (*)
  REM SESSION 02
  TRACK 02 MODE1/2048
    INDEX 01 00:00:${String(frames + 2).padStart(2, "0")}
`,
    ],
    "Session.cue"
  )
  const output = await prepareCueIso([bin], cue)
  expect(output.size).toBe(data.length)
  expect(
    new Uint8Array(await new Response(output.stream()).arrayBuffer())
  ).toEqual(data)
})

test("keeps simultaneous BIN collisions visible when completing a CUE selection", async () => {
  const cue = new File(
    ['FILE "disc.bin" BINARY\nTRACK 01 MODE1/2048\nINDEX 01 00:00:00'],
    "disc.cue"
  )
  const bins = [
    new File([await isoBytes()], "disc.bin"),
    new File([await isoBytes()], "DISC.BIN"),
  ]
  const selected = selectCueFiles(resumeCueSelection([cue], bins))
  await expect(
    prepareCueIso(selected.bins, selected.cue)
  ).rejects.toMatchObject({ code: "invalidImage" })
})

test("picks the next compatible track when a readable raw track contains Form 2", async () => {
  const first = rawMode2(await isoBytes())
  first[18] = 0x20
  first[22] = 0x20
  const second = await isoBytes()
  second[0] = 42
  const cue = new File(
    [
      `FILE "Raw.bin" BINARY
  TRACK 01 MODE2/2352
    INDEX 01 00:00:00
FILE "Cooked.bin" BINARY
  TRACK 02 MODE1/2048
    INDEX 01 00:00:00
`,
    ],
    "Mixed Data.cue"
  )
  const output = await prepareCueIso(
    [new File([first], "Raw.bin"), new File([second], "Cooked.bin")],
    cue
  )
  expect(
    new Uint8Array(await new Response(output.stream()).arrayBuffer())
  ).toEqual(second)
})
