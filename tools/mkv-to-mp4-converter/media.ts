import { openLocalMedia } from "@workspace/local-media"

export type TrackKind = "video" | "audio" | "subtitle" | "other"
export type Track = {
  index: number
  kind: TrackKind
  codec?: string
  language?: string
  title?: string
}
type ProbedTrack = {
  index: number
  codec_type?: string
  codec_name?: string
  disposition?: { attached_pic?: number }
  tags?: { language?: string; title?: string }
}

export type TrackPlan = { included: Track[]; excluded: Track[] }

const videoCodecs = new Set(["h264", "hevc", "av1", "vp9"])
// These formats retain their full packet payload in the bundled MP4 muxer.
const audioCodecs = new Set(["aac", "mp3", "ac3", "eac3", "opus"])

function trackKind(track: ProbedTrack): TrackKind {
  const kind = track.codec_type
  if (kind === "video" && !track.disposition?.attached_pic) return kind
  if (kind === "audio" || kind === "subtitle") return kind
  return "other"
}

export async function readTrackPlan(
  file: File,
  signal: AbortSignal
): Promise<TrackPlan> {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const path = "tracks.json"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "format=format_name:stream=index,codec_type,codec_name:stream_tags=language,title:stream_disposition=attached_pic",
      "-of",
      "json",
      input,
      "-o",
      path,
    ])
    const { format, streams } = JSON.parse(
      (await ffmpeg.readFile(path, "utf8")) as string
    ) as {
      format?: { format_name: string }
      streams: ProbedTrack[]
    }
    if (!format?.format_name.split(",").includes("matroska")) {
      throw new Error("A Matroska video is required")
    }
    const included: Track[] = []
    const excluded: Track[] = []
    for (const source of streams) {
      const track: Track = {
        index: source.index,
        kind: trackKind(source),
        codec: source.codec_name,
        language: source.tags?.language,
        title: source.tags?.title,
      }
      const codecs =
        track.kind === "video"
          ? videoCodecs
          : track.kind === "audio"
            ? audioCodecs
            : undefined
      const target =
        track.codec && codecs?.has(track.codec) ? included : excluded
      target.push(track)
    }
    if (!included.some(({ kind }) => kind === "video")) {
      return {
        included: [],
        excluded: [...included, ...excluded].sort((a, b) => a.index - b.index),
      }
    }
    return { included, excluded }
  } finally {
    close()
  }
}

export async function remuxMkv(
  file: File,
  plan: TrackPlan,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const output = "video.mp4"
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      ...plan.included.flatMap(({ index }) => ["-map", `0:${index}`]),
      "-c",
      "copy",
      "-copytb",
      "1",
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not remux the video to MP4")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
