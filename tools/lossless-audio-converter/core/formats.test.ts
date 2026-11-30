import { expect, it } from "vitest"

import { formatArgs, readSourceAudio } from "./formats"
import type { Format } from "./formats"

const container = "mov,mp4,m4a,3gp,3g2,mj2"
const wavStream = {
  codec_name: "pcm_s16le",
  bits_per_sample: 16,
  channels: 2,
  sample_rate: "44100",
}

function probe(
  name: string,
  changes: Partial<typeof wavStream> & { bits_per_raw_sample?: string } = {}
) {
  return JSON.stringify({
    format: { format_name: name },
    streams: [{ ...wavStream, ...changes }],
  })
}

it.each([
  ["wav", "wav", {}, 16],
  ["wav", "wav", { bits_per_raw_sample: "N/A" }, 16],
  ["wav", "wav", { codec_name: "pcm_s24le", bits_per_raw_sample: "24" }, 24],
  ["flac", "flac", { codec_name: "flac", bits_per_raw_sample: "24" }, 24],
  [container, "alac", { codec_name: "alac", bits_per_raw_sample: "16" }, 16],
] as const)(
  "detects %s as %s with matching PCM precision",
  (input, format, changes, bitDepth) => {
    expect(readSourceAudio(probe(input, changes))).toEqual({
      format,
      bitDepth,
      sampleRate: 44100,
      channels: 2,
    })
  }
)

it.each([
  "{}",
  probe("wav", { codec_name: "pcm_f32le", bits_per_sample: 32 }),
  probe("wav", { codec_name: "adpcm_ima_wav" }),
  probe(container, { codec_name: "aac" }),
  probe("flac", { codec_name: "flac", bits_per_raw_sample: "8" }),
  probe("wav", { bits_per_raw_sample: "32" }),
  probe("wav", { sample_rate: "" }),
  probe("wav", { sample_rate: "4.1" }),
  probe("wav", { channels: 0 }),
  probe("wav", { channels: 2.5 }),
  probe("unknown"),
])("rejects an unsupported source %s", (json) => {
  expect(readSourceAudio(json)).toBeNull()
})

it.each([
  ["wav", 16, ["-c:a", "pcm_s16le"]],
  ["wav", 24, ["-c:a", "pcm_s24le"]],
  ["flac", 16, ["-c:a", "flac", "-sample_fmt", "s16"]],
  ["flac", 24, ["-c:a", "flac", "-sample_fmt", "s32"]],
  ["alac", 16, ["-c:a", "alac", "-sample_fmt", "s16p"]],
  ["alac", 24, ["-c:a", "alac", "-sample_fmt", "s32p"]],
] satisfies [Format, 16 | 24, string[]][])(
  "selects the %s encoder for %i-bit audio",
  (format, depth, args) => {
    expect(formatArgs(format, depth)).toEqual(args)
  }
)
