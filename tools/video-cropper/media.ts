import { openLocalMedia } from "@workspace/local-media"
import {
  extractVideoFrame,
  inspectVideoTrack,
} from "@workspace/local-media/frame"
import { cropPixels, rotatedSize } from "./geometry"
import type { Crop, Rotation, Size } from "./geometry"

export { hasSingleVideoTrack } from "@workspace/local-media/preview"

export async function readFallbackFrame(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    return await extractVideoFrame(ffmpeg, input)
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
    const video = await inspectVideoTrack(ffmpeg, input)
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
      "-bf",
      "0",
      "-preset",
      "veryfast",
      "-crf",
      "18",
      "-pix_fmt",
      "yuv420p",
      "-enc_time_base",
      video.time_base ?? "1:90000",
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
