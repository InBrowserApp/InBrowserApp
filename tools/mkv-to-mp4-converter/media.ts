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
    const mapping = plan.included.flatMap(({ index }) => ["-map", `0:${index}`])
    const trackMetadata = plan.included.flatMap(
      ({ title, language }, outputIndex) => {
        // Keep regional language tags in the handler name when the MP4 field cannot store them.
        const standardLanguage =
          language && /^[a-z]{3}$/i.test(language)
            ? language.toLowerCase()
            : undefined
        const extraLanguage = standardLanguage ? undefined : language
        const name = [title, extraLanguage].filter(Boolean).join(" · ")
        const option = `-metadata:s:${outputIndex}`
        const values = name ? [option, `handler_name=${name}`] : []
        if (standardLanguage && standardLanguage !== language) {
          values.push(option, `language=${standardLanguage}`)
        }
        return values
      }
    )
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output",
      "-i",
      input,
      ...mapping,
      "-c",
      "copy",
      "-copytb",
      "1",
      ...trackMetadata,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not remux the video to MP4")

    // An unused audio track can be empty. The exported MP4 must still contain a picture.
    const report = "output-picture.csv"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "V",
      "-show_entries",
      "stream=nb_frames",
      "-of",
      "csv=p=0",
      output,
      "-o",
      report,
    ])
    const frames = (await ffmpeg.readFile(report, "utf8")) as string
    if (!frames.split("\n").some((value) => Number(value) > 0)) {
      throw new Error("No video frames in the MP4")
    }
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
