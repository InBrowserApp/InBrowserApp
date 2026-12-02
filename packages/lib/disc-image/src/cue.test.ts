import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { gunzipSync } from "node:zlib"
import { expect, test } from "vitest"

import { openCueImage } from "./cue"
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
