import type { openLocalMedia } from "./index"

type TrackKind = "video" | "audio" | "subtitle" | "other"
export type MatroskaTrack = {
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
type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]

function trackKind(track: ProbedTrack): TrackKind {
  const kind = track.codec_type
  if (kind === "video" && !track.disposition?.attached_pic) return kind
  if (kind === "audio" || kind === "subtitle") return kind
  return "other"
}

export async function inspectMatroskaTracks(
  ffmpeg: Engine,
  input: string
): Promise<MatroskaTrack[]> {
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
  return streams.map((source) => ({
    index: source.index,
    kind: trackKind(source),
    codec: source.codec_name,
    language: source.tags?.language,
    title: source.tags?.title,
  }))
}

const names = new Map([
  ["h264", "H.264"],
  ["hevc", "HEVC"],
  ["eac3", "E-AC-3"],
  ["ac3", "AC-3"],
  ["opus", "Opus"],
  ["vorbis", "Vorbis"],
  ["subrip", "SRT"],
  ["webvtt", "WebVTT"],
  ["hdmv_pgs_subtitle", "PGS"],
  ["dvd_subtitle", "VobSub"],
])

export function matroskaTrackDetail(
  track: MatroskaTrack,
  languages: Intl.DisplayNames
) {
  const codec =
    track.codec &&
    (names.get(track.codec) ?? track.codec.replaceAll("_", " ").toUpperCase())
  const code = track.language === "und" ? undefined : track.language
  const localized =
    code && /^[a-z]{2,3}(?:-[a-z]{4})?(?:-(?:[a-z]{2}|\d{3}))?$/i.test(code)
      ? (languages.of(code) ?? code)
      : code
  return [codec, localized, track.title].filter(Boolean).join(" · ")
}
