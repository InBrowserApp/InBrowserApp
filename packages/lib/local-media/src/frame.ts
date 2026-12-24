import type { openLocalMedia } from "./index"

export type FrameSize = { width: number; height: number }
type VideoTrack = FrameSize & {
  index: number
  start_time?: string
  duration?: string
  time_base?: string
  disposition?: { default?: number }
  sample_aspect_ratio?: string
  side_data_list?: { rotation?: number }[]
}
type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]

export function evenFrameSize({ width, height }: FrameSize): FrameSize {
  return {
    width: Math.max(2, Math.floor(width / 2) * 2),
    height: Math.max(2, Math.floor(height / 2) * 2),
  }
}

export async function inspectVideoTrack(ffmpeg: Engine, input: string) {
  const report = "source.json"
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    "V",
    "-show_entries",
    "format=start_time,duration:stream=start_time,index,width,height,sample_aspect_ratio,time_base,duration:stream_disposition=default:stream_side_data=rotation",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams, format } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as {
    streams: VideoTrack[]
    format?: { start_time?: string; duration?: string }
  }
  const video =
    streams.find((track) => track.disposition?.default) ?? streams[0]
  if (!video?.width || !video.height) throw new Error("Missing video track")
  // FFmpeg input seeking is relative to the container start, not absolute PTS.
  const offset = Math.max(
    0,
    Number(video.start_time ?? 0) - Number(format?.start_time ?? 0)
  )
  const duration =
    video.duration === undefined
      ? Number(format?.duration) - offset
      : Number(video.duration)
  return { ...video, offset, durationSeconds: duration }
}

export async function mapPrimaryAudioToAAC(ffmpeg: Engine, input: string) {
  const report = "audio.json"
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    "a",
    "-show_entries",
    "stream=index:stream_disposition=default",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as { streams: { index: number; disposition?: { default?: number } }[] }
  const audio =
    streams.find((track) => track.disposition?.default) ?? streams[0]
  return audio
    ? ["-map", `0:${audio.index}`, "-c:a", "aac", "-b:a", "160k"]
    : []
}

export function displaySize(video: VideoTrack) {
  const [n = 1, d = 1] = (video.sample_aspect_ratio ?? "1:1")
    .split(":")
    .map(Number)
  const ratio = n / d
  const width = video.width * (Number.isFinite(ratio) && ratio > 0 ? ratio : 1)
  const height = video.height
  const rotation =
    video.side_data_list?.find(({ rotation }) => rotation !== undefined)
      ?.rotation ?? 0
  const sideways = Math.round(rotation / 90) % 2 !== 0
  return evenFrameSize(
    sideways ? { width: height, height: width } : { width, height }
  )
}

export function scaledDisplaySize(size: FrameSize, maxEdge: number) {
  const scale = Math.min(1, maxEdge / Math.max(size.width, size.height))
  return evenFrameSize({
    width: size.width * scale,
    height: size.height * scale,
  })
}

export async function extractVideoFrame(ffmpeg: Engine, input: string) {
  const video = await inspectVideoTrack(ffmpeg, input)
  const size = displaySize(video)
  const frame = scaledDisplaySize(size, 1280)
  const output = "frame.png"
  const code = await ffmpeg.exec([
    "-abort_on",
    "empty_output",
    "-i",
    input,
    "-map",
    `0:${video.index}`,
    "-vf",
    `scale=${frame.width}:${frame.height},setsar=1`,
    "-frames:v",
    "1",
    "-update",
    "1",
    output,
  ])
  if (code !== 0) throw new Error("Could not read a video frame")
  const bytes = (await ffmpeg.readFile(
    output,
    "binary"
  )) as Uint8Array<ArrayBuffer>
  return { size, blob: new Blob([bytes], { type: "image/png" }) }
}
