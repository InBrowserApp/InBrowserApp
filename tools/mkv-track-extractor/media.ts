import { openLocalMedia } from "@workspace/local-media"
import { inspectMatroskaTracks } from "@workspace/local-media/matroska"
import type { MatroskaTrack } from "@workspace/local-media/matroska"

const formats = {
  m4a: { muxer: "ipod", mime: "audio/mp4" },
  mp3: { muxer: "mp3", mime: "audio/mpeg" },
  flac: { muxer: "flac", mime: "audio/flac" },
  opus: { muxer: "opus", mime: "audio/ogg" },
  ogg: { muxer: "ogg", mime: "audio/ogg" },
  mka: { muxer: "matroska", mime: "audio/x-matroska" },
  srt: { muxer: "srt", mime: "text/plain;charset=utf-8" },
  ass: { muxer: "ass", mime: "text/plain;charset=utf-8" },
  vtt: { muxer: "webvtt", mime: "text/vtt;charset=utf-8" },
} as const

type Format = keyof typeof formats
export type ExtractableTrack = MatroskaTrack & { format?: Format }

const audioFormats = new Map<string, Format>([
  ["aac", "m4a"],
  ["mp3", "mp3"],
  ["flac", "flac"],
  ["opus", "opus"],
  ["vorbis", "ogg"],
])
const subtitleFormats = new Map<string, Format>([
  ["subrip", "srt"],
  ["ass", "ass"],
  ["ssa", "ass"],
  ["webvtt", "vtt"],
])

function trackOutput({ kind, codec }: MatroskaTrack) {
  if (!codec) return undefined
  return kind === "audio"
    ? (audioFormats.get(codec) ?? "mka")
    : subtitleFormats.get(codec)
}

export async function readTracks(
  file: File,
  signal: AbortSignal
): Promise<ExtractableTrack[]> {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const tracks = await inspectMatroskaTracks(ffmpeg, input)
    return tracks
      .filter(({ kind }) => kind === "audio" || kind === "subtitle")
      .map((track) => ({ ...track, format: trackOutput(track) }))
  } finally {
    close()
  }
}

export async function extractTrack(
  file: File,
  track: ExtractableTrack,
  signal: AbortSignal
) {
  if (!track.format) throw new Error("Unsupported track format")
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const { muxer, mime } = formats[track.format]
    const output = `track.${track.format}`
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output",
      "-i",
      input,
      "-map",
      `0:${track.index}`,
      "-c",
      "copy",
      "-map_chapters",
      "-1",
      "-f",
      muxer,
      output,
    ])
    if (code !== 0) throw new Error("Could not extract this MKV track")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: mime })
  } finally {
    close()
  }
}
