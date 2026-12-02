import { openLocalMedia } from "@workspace/local-media"
import type { Speed } from "./speeds"

type Stream = {
  index: number
  codec_type: string
  avg_frame_rate?: string
  r_frame_rate?: string
  disposition?: { attached_pic?: number; default?: number }
}

function primary(tracks: Stream[]) {
  return tracks.find((track) => track.disposition?.default) ?? tracks[0]
}

function frameRate(value: string | undefined) {
  const [numerator = 0, denominator = 1] = (value ?? "").split("/").map(Number)
  const rate = numerator / denominator
  return Number.isFinite(rate) && rate > 0 ? rate : 0
}

function tempo(rate: Speed) {
  // A single atempo above 2 can skip samples instead of blending them.
  if (rate === 0.25) return "atempo=0.5,atempo=0.5"
  if (rate === 4) return "atempo=2,atempo=2"
  return `atempo=${rate}`
}

export async function changeSpeed(
  file: File,
  speed: Speed,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const report = "tracks.json"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "stream=index,codec_type,avg_frame_rate,r_frame_rate:stream_disposition=default,attached_pic",
      "-of",
      "json",
      input,
      "-o",
      report,
    ])
    const { streams } = JSON.parse(
      (await ffmpeg.readFile(report, "utf8")) as string
    ) as { streams: Stream[] }
    const video = primary(
      streams.filter(
        (track) =>
          track.codec_type === "video" && !track.disposition?.attached_pic
      )
    )
    if (!video) throw new Error("Missing video stream")
    const audio = primary(
      streams.filter((track) => track.codec_type === "audio")
    )
    const sourceFPS =
      Math.max(
        frameRate(video.avg_frame_rate),
        frameRate(video.r_frame_rate)
      ) || 30
    const fps = Math.min(60, Math.max(1, sourceFPS * speed)).toFixed(6)
    const filter = `settb=AVTB,setpts=PTS/${speed},fps=${fps}:eof_action=pass,pad=ceil(iw/2)*2:ceil(ih/2)*2`
    const audioArgs = audio
      ? [
          "-map",
          `0:${audio.index}`,
          "-af",
          `aresample=async=1:first_pts=0,${tempo(speed)}`,
          "-c:a",
          "aac",
          "-b:a",
          "160k",
        ]
      : []
    const output = "speed.mp4"
    const result = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      "-map",
      `0:${video.index}`,
      "-vf",
      filter,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      ...audioArgs,
      "-movflags",
      "+faststart",
      output,
    ])
    if (result !== 0)
      throw new Error("Could not export video at the selected speed")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
