import { openLocalMedia } from "@workspace/local-media"
import { BlobSource, Input, MP4, QTFF, WEBM } from "mediabunny"
import { cropPixels, evenSize, rotatedSize } from "./geometry"
import type { Crop, Rotation, Size } from "./geometry"

type VideoStream = Size & {
  index: number
  disposition?: { default?: number }
  sample_aspect_ratio?: string
  side_data_list?: { rotation?: number }[]
}

type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]

export async function hasSingleVideoTrack(file: File) {
  const input = new Input({
    formats: [MP4, QTFF, WEBM],
    source: new BlobSource(file),
  })
  try {
    return (await input.getVideoTracks()).length === 1
  } catch {
    return false
  } finally {
    input.dispose()
  }
}

async function videoTrack(ffmpeg: Engine, input: string) {
  const report = "source.json"
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    "V",
    "-show_entries",
    "stream=index,width,height,sample_aspect_ratio:stream_disposition=default:stream_side_data=rotation",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as { streams: VideoStream[] }
  const video =
    streams.find((track) => track.disposition?.default) ?? streams[0]
  if (!video?.width || !video.height) throw new Error("Missing video track")
  return video
}

export async function readFallbackFrame(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await videoTrack(ffmpeg, input)
    const [n = 1, d = 1] = (video.sample_aspect_ratio ?? "1:1")
      .split(":")
      .map(Number)
    const ratio = n / d
    const display = {
      width: video.width * (Number.isFinite(ratio) && ratio > 0 ? ratio : 1),
      height: video.height,
    }
    const rotation =
      video.side_data_list?.find(({ rotation }) => rotation !== undefined)
        ?.rotation ?? 0
    const size = evenSize(rotatedSize(display, Math.round(rotation / 90) * 90))
    const scale = Math.min(1, 1280 / Math.max(size.width, size.height))
    const frame = evenSize({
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
  } finally {
    close()
  }
}

const rotations: Record<Rotation, string[]> = {
  0: [],
  90: ["transpose=clock"],
  180: ["hflip", "vflip"],
  270: ["transpose=cclock"],
}

export async function exportCrop(
  file: File,
  size: Size,
  rotation: Rotation,
  crop: Crop,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await videoTrack(ffmpeg, input)
    const { width, height, x, y } = cropPixels(
      crop,
      rotatedSize(size, rotation)
    )
    const filter = [
      `scale=${size.width}:${size.height}`,
      "setsar=1",
      ...rotations[rotation],
      `crop=${width}:${height}:${x}:${y}:exact=1`,
    ].join(",")
    const output = "cropped.mp4"
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      "-map",
      `0:${video.index}`,
      "-map",
      "0:a:0?",
      "-vf",
      filter,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "18",
      "-pix_fmt",
      "yuv420p",
      "-fps_mode",
      "vfr",
      "-c:a",
      "aac",
      "-b:a",
      "160k",
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not export the video")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
