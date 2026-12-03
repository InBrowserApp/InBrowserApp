import { expect, it } from "vitest"
import { readAudioInfo } from "./audio"
import { formatTime, trackArgs, trackFilename } from "./output"

const wav = {
  format: { format_name: "wav" },
  streams: [
    {
      codec_name: "pcm_s16le",
      bits_per_sample: 16,
      sample_rate: "44100",
      duration_ts: 352800,
      time_base: "1/44100",
    },
  ],
}
const stream = wav.streams[0]!
const read = (probe: unknown) => readAudioInfo(JSON.stringify(probe))

it("reads integer PCM WAV and FLAC with a known sample count", () => {
  expect(read(wav)).toEqual({
    format: "wav",
    depth: 16,
    rate: 44100,
    samples: 352800,
  })
  expect(
    read({
      format: { format_name: "flac" },
      streams: [{ ...stream, codec_name: "flac", bits_per_raw_sample: "24" }],
    })
  ).toEqual({ format: "flac", depth: 24, rate: 44100, samples: 352800 })
})

it.each([
  {},
  { streams: [] },
  { streams: [stream] },
  { ...wav, streams: [{ ...stream, sample_rate: undefined }] },
  { ...wav, streams: [{ ...stream, sample_rate: "25" }] },
  { ...wav, streams: [{ ...stream, bits_per_sample: 32 }] },
  { ...wav, streams: [{ ...stream, duration_ts: undefined }] },
  { ...wav, streams: [{ ...stream, duration_ts: 2.5 }] },
  { ...wav, streams: [{ ...stream, duration_ts: 0 }] },
  { ...wav, streams: [{ ...stream, time_base: "1/1000" }] },
  { ...wav, streams: [{ ...stream, codec_name: "mp3" }] },
  { ...wav, format: { format_name: "flac" } },
  { ...wav, format: { format_name: "mp3" } },
])("does not mistake unsupported audio for a lossless album", (probe) => {
  expect(read(probe)).toBeNull()
})

const album = { title: "Night Signals", artist: "Various Artists", tracks: [] }
const track = {
  number: 3,
  frames: 249,
  title: "A/B",
  artist: "Radio Group",
  start: 146412,
  end: 253428,
}

it("uses exact sample trim offsets, the source codec and CUE metadata", () => {
  const audio = {
    format: "wav",
    depth: 16,
    rate: 44100,
    samples: 352800,
  } as const
  expect(trackArgs(audio, album, track)).toEqual({
    input: ["-ss", "2"],
    output: [
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-af",
      "atrim=start_sample=58212:end_sample=165228,asetpts=PTS-STARTPTS",
      "-c:a",
      "pcm_s16le",
      "-metadata",
      "title=A/B",
      "-metadata",
      "artist=Radio Group",
      "-metadata",
      "album=Night Signals",
      "-metadata",
      "album_artist=Various Artists",
      "-metadata",
      "track=3",
    ],
  })
  const unnamed = { ...track, artist: undefined, title: undefined, start: 0 }
  const first = trackArgs(
    { ...audio, format: "flac", depth: 24 },
    album,
    unnamed
  )
  expect(first.input).toEqual(["-ss", "0"])
  expect(first.output).toContain("s32")
  expect(first.output).toContain("artist=Various Artists")
  expect(first.output).not.toContain("title=undefined")
  expect(
    trackArgs({ ...audio, format: "flac" }, { tracks: [] }, unnamed).output
  ).toContain("s16")
})

it("keeps ordered portable filenames and displays sub-second timing", () => {
  expect(trackFilename(track, "flac")).toBe("03 - A_B.flac")
  expect(trackFilename({ ...track, title: " . " }, "wav")).toBe("03.wav")
  expect(trackFilename({ ...track, title: undefined }, "wav")).toBe("03.wav")
  expect(trackFilename({ ...track, title: "🙌".repeat(60) }, "wav")).toBe(
    `03 - ${"🙌".repeat(55)}.wav`
  )
  expect(formatTime(0, 44100)).toBe("0:00.00")
  expect(formatTime(44100 * 62 + 17640, 44100)).toBe("1:02.40")
})
