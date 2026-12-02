import { openLocalMedia } from "@workspace/local-media"
import {
  extractVideoFrame,
  inspectVideoTrack,
} from "@workspace/local-media/frame"
import { mosaicRegion } from "./geometry"
import type { FrameSize } from "@workspace/local-media/frame"
import type { Box } from "./geometry"

type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]

async function audioMap(ffmpeg: Engine, input: string) {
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

export async function readFrame(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    return await extractVideoFrame(ffmpeg, input)
  } finally {
    close()
  }
}

export async function pixelateVideo(
  file: File,
  size: FrameSize,
  box: Box,
  blockSize: number,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const audio = await audioMap(ffmpeg, input)
    const { x, y, width, height, columns, rows } = mosaicRegion(
      box,
      size,
      blockSize
    )
    const graph = [
      `[0:${video.index}]scale=${size.width}:${size.height},setsar=1,split[base][area]`,
      `[area]crop=${width}:${height}:${x}:${y}:exact=1,scale=${columns}:${rows}:flags=area,scale=${width}:${height}:flags=neighbor[tiles]`,
      `[base][tiles]overlay=${x}:${y}:shortest=1[out]`,
    ].join(";")
    const output = "mosaic.mp4"
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      "-filter_complex",
      graph,
      "-map",
      "[out]",
      "-c:v",
      "libx264",
      // Avoid reordering variable-rate tail frames, which can shorten MP4 duration.
      "-bf",
      "0",
      "-preset",
      "veryfast",
      "-crf",
      "19",
      "-pix_fmt",
      "yuv420p",
      "-fps_mode",
      "vfr",
      ...audio,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not export the mosaic")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
