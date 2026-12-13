import { openLocalMedia } from "@workspace/local-media"

type Engine = Awaited<ReturnType<typeof openLocalMedia>>
type Stream = {
  index: number
  codec_type: string
  codec_name?: string
  codec_tag_string?: string
  disposition?: { attached_pic?: number }
  tags?: { language?: string; title?: string; handler_name?: string }
}
type Probe = { format?: { format_name: string }; streams: Stream[] }
export type Track = {
  index: number
  number: number
  language?: string
  title?: string
}
export type Captions = { srt: string; vtt: string; count: number }

async function extract(
  { ffmpeg, input }: Engine,
  index: number
): Promise<Captions> {
  const code = await ffmpeg.exec([
    "-v",
    "error",
    "-xerror",
    "-abort_on",
    "empty_output",
    "-i",
    input,
    "-map",
    "0:" + index,
    "-map_chapters",
    "-1",
    "-c:s",
    "srt",
    "track.srt",
  ])
  if (code !== 0) throw new Error("Cannot decode subtitles")
  return formatCaptions((await ffmpeg.readFile("track.srt", "utf8")) as string)
}

// FFmpeg emits numbered SRT records. A blank line inside the original text
// is not a new cue, so split only at the next record header.
function formatCaptions(source: string): Captions {
  const srt: string[] = []
  const vtt: string[] = []
  const records = source
    .replace(/\r\n?/g, "\n")
    .split(/\n\n(?=\d+\n\d+:\d\d:\d\d,\d{3} --> )/)
  for (const record of records) {
    const header =
      /^\d+\n(\d+:\d\d:\d\d,\d{3}) --> (\d+:\d\d:\d\d,\d{3})\n/.exec(record)
    if (!header) throw new Error("No timed text")
    const text = record
      .slice(header[0].length)
      .split("\n")
      .filter((line) => line.trim())
      .join("\n")
    const payload = text.replace(/<font [^>]*>|<\/font>/gi, "")
    if (!payload.replace(/<\/?[ibu]>/gi, "").trim()) continue
    // Some fragmented files decode successfully with zero-duration cues.
    const start = header[1]!,
      end = header[2]!
    if (Number(end.replace(/\D/g, "")) <= Number(start.replace(/\D/g, "")))
      throw new Error("Invalid subtitle timing")
    const timing = start + " --> " + end
    srt.push(srt.length + 1 + "\n" + timing + "\n" + text + "\n")
    const escaped = payload
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replace(/&lt;(\/?[ibu])&gt;/g, "<$1>")
    vtt.push(timing.replaceAll(",", ".") + "\n" + escaped + "\n")
  }
  if (!srt.length) throw new Error("No timed text")
  return {
    srt: srt.join("\n"),
    vtt: "WEBVTT\n\n" + vtt.join("\n"),
    count: srt.length,
  }
}

export async function openVideo(file: File, signal: AbortSignal) {
  const media = await openLocalMedia(file, signal)
  const { ffmpeg, input, close } = media
  try {
    // This WASM build can return -1 on success. Check the report itself.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "format=format_name:stream=index,codec_type,codec_name,codec_tag_string:stream_tags=language,title,handler_name:stream_disposition=attached_pic",
      "-of",
      "json",
      input,
      "-o",
      "source.json",
    ])
    const { format, streams } = JSON.parse(
      (await ffmpeg.readFile("source.json", "utf8")) as string
    ) as Probe
    if (
      !format?.format_name.split(",").includes("mov") ||
      !streams.some(
        (s) => s.codec_type === "video" && !s.disposition?.attached_pic
      )
    )
      throw new Error("Not an MP4 video")
    const subtitles = streams.filter(
      (s) =>
        s.codec_type === "subtitle" ||
        ["wvtt", "stpp", "tx3g"].includes(s.codec_tag_string ?? "")
    )
    const tracks: Track[] = []
    subtitles.forEach(({ index, codec_name, tags }, i) => {
      if (codec_name !== "mov_text") return
      const language = tags?.language
      const title = tags?.title || tags?.handler_name
      tracks.push({
        index,
        number: i + 1,
        language:
          language && language !== "und" && /^[a-z]{2,3}$/i.test(language)
            ? language
            : undefined,
        title: title === "SubtitleHandler" ? undefined : title,
      })
    })
    if (!tracks.length) {
      close()
      return subtitles.length ? ("unsupported" as const) : ("empty" as const)
    }
    return {
      tracks,
      partial: tracks.length < subtitles.length,
      extract: (track: Track) => extract(media, track.index),
    }
  } catch {
    close()
    return "invalid" as const
  }
}

export type Video = Exclude<Awaited<ReturnType<typeof openVideo>>, string>
