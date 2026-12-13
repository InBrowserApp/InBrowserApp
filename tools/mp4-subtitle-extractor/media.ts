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
  const map = ["-map", "0:" + index, "-map_chapters", "-1"]
  const code = await ffmpeg.exec([
    "-v",
    "error",
    "-xerror",
    "-abort_on",
    "empty_output",
    "-i",
    input,
    ...map,
    "-c:s",
    "srt",
    "track.srt",
    ...map,
    "-c:s",
    "webvtt",
    "track.vtt",
  ])
  if (code !== 0) throw new Error("Cannot decode subtitles")
  const read = async (path: string) =>
    ((await ffmpeg.readFile(path, "utf8")) as string).replace(/\r\n?/g, "\n")
  const srt = await read("track.srt")
  const vtt = await read("track.vtt")
  const count = srt.match(/^\d+:\d\d:\d\d,\d{3} --> /gm)?.length
  if (!count || !vtt.startsWith("WEBVTT")) throw new Error("No timed text")
  return { srt, vtt, count }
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
