import { openLocalMedia } from "@workspace/local-media"
import {
  extractVideoFrame,
  inspectVideoTrack,
  mapPrimaryAudioToAAC,
} from "@workspace/local-media/frame"
import { mosaicRegion } from "./geometry"
import { motionExpression, movingRegion, type Keyframe } from "./motion"
import type { FrameSize } from "@workspace/local-media/frame"
import type { Box } from "./geometry"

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
  signal: AbortSignal,
  keyframes: readonly Keyframe[] = []
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const audio = await mapPrimaryAudioToAAC(ffmpeg, input)
    const [first, ...rest] = keyframes
    const region = first
      ? movingRegion(box, size, blockSize)
      : mosaicRegion(box, size, blockSize)
    const { width, height, columns, rows } = region
    const x = first
      ? motionExpression([first, ...rest], "x", size.width, width)
      : region.x
    const y = first
      ? motionExpression([first, ...rest], "y", size.height, height)
      : region.y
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
      "-enc_time_base",
      video.time_base ?? "1:90000",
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
