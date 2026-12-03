import { expect, it } from "vitest"
import { parseCue, trackRanges } from "./cue"
import { cueEncodings, decodeCue } from "./encoding"

const base = 'FILE "Album.wav" WAVE'
const cue = `
REM DATE 1981
TITLE "Night Signals"
PERFORMER "Various Artists"
${base}
  track 01 audio
    TITLE "Station"
    INDEX 00 00:00:00
    INDEX 01 00:00:12
  TRACK 03 AUDIO
    TITLE "Transmission"
    PERFORMER Radio Group
    INDEX 00 00:02:20
    INDEX 01 00:02:37
`

it("reads an ordered audio cue and bounds the full recording", () => {
  const result = parseCue(cue)
  expect(result).toEqual({
    album: {
      title: "Night Signals",
      artist: "Various Artists",
      tracks: [
        { number: 1, frames: 12, title: "Station" },
        {
          number: 3,
          frames: 187,
          title: "Transmission",
          artist: "Radio Group",
        },
      ],
    },
  })
  if (!("album" in result)) throw new Error("Invalid fixture")
  const { tracks } = result.album
  expect(trackRanges(tracks, 44100, 150000)).toEqual([
    { ...tracks[0], start: 0, end: 109956 },
    { ...tracks[1], start: 109956, end: 150000 },
  ])
  expect(trackRanges(tracks, 44100, 109956)).toBeNull()
  expect(trackRanges(tracks, 32000, 150000)?.[1]?.start).toBe(79787)
})

it.each([
  "",
  "FILE",
  "TRACK 01 AUDIO\nINDEX 01 00:00:00",
  `${base}\nTRACK 00 AUDIO\nINDEX 01 00:00:00`,
  `${base}\nTRACK`,
  `${base}\nTRACK AUDIO\nINDEX 01 00:00:00`,
  `${base}\nTRACK 01\nINDEX 01 00:00:00`,
  `${base}\nTRACK 01 MODE1/2352\nINDEX 01 00:00:00`,
  `${base}\nTRACK 01 AUDIO`,
  `${base}\nTRACK 01 AUDIO\nTRACK 02 AUDIO\nINDEX 01 00:08:00`,
  `${base}\nINDEX 01 00:00:00`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 invalid`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 00:60:00`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 00:00:75`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 100000000000000000:00:00`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 00:01:00\nINDEX 01 00:02:00`,
  `${base}\nTRACK 02 AUDIO\nINDEX 01 00:01:00\nTRACK 01 AUDIO\nINDEX 01 00:02:00`,
  `${base}\nTRACK 01 AUDIO\nINDEX 01 00:02:00\nTRACK 02 AUDIO\nINDEX 01 00:02:00`,
])("rejects invalid or ambiguous offsets for %j", (source) => {
  expect(parseCue(source)).toEqual({ error: "invalidCue" })
})

it("rejects cues spanning multiple files", () => {
  expect(parseCue(`${cue}\nFILE Second.flac WAVE`)).toEqual({
    error: "multipleFiles",
  })
})

it("accepts absent names and decodes common CUE text encodings", () => {
  expect(
    parseCue(`TITLE ""\n${base}\nTRACK 01 AUDIO\nTITLE\nINDEX 01 00:00:00`)
  ).toEqual({
    album: {
      title: undefined,
      tracks: [{ number: 1, frames: 0, title: undefined }],
    },
  })
  const encode = new TextEncoder()
  expect(decodeCue(encode.encode("雪").buffer, cueEncodings[0][0])).toEqual({
    text: "雪",
    legacy: false,
  })
  expect(
    decodeCue(Uint8Array.of(0xff, 0xfe, 0x41, 0).buffer, "windows-1252")
  ).toEqual({ text: "A", legacy: false })
  expect(
    decodeCue(Uint8Array.of(0xfe, 0xff, 0, 0x41).buffer, "windows-1252")
  ).toEqual({ text: "A", legacy: false })
  expect(decodeCue(Uint8Array.of(0xe9).buffer, "windows-1252")).toEqual({
    text: "é",
    legacy: true,
  })
  expect(decodeCue(Uint8Array.of(0x93, 0xfa).buffer, "shift_jis")).toEqual({
    text: "日",
    legacy: true,
  })
})
