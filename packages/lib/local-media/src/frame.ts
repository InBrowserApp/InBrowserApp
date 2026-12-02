import type { openLocalMedia } from "./index"

export type FrameSize = { width: number; height: number }
type VideoTrack = FrameSize & {
  index: number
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
    "stream=index,width,height,sample_aspect_ratio,time_base:stream_disposition=default:stream_side_data=rotation",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as { streams: VideoTrack[] }
  const video =
    streams.find((track) => track.disposition?.default) ?? streams[0]
  if (!video?.width || !video.height) throw new Error("Missing video track")
  return video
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

function displaySize(video: VideoTrack) {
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

export async function extractVideoFrame(ffmpeg: Engine, input: string) {
  const video = await inspectVideoTrack(ffmpeg, input)
  const size = displaySize(video)
  const scale = Math.min(1, 1280 / Math.max(size.width, size.height))
  const frame = evenFrameSize({
    width: size.width * scale,
    height: size.height * scale,
  })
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
