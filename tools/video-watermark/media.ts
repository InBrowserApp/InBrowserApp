import { openLocalMedia } from "@workspace/local-media"
import {
  extractVideoFrame,
  inspectVideoTrack,
  mapPrimaryAudioToAAC,
} from "@workspace/local-media/frame"
import type { FrameSize } from "@workspace/local-media/frame"
import type { Placement } from "./geometry"

export async function readFrame(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    return await extractVideoFrame(ffmpeg, input)
  } finally {
    close()
  }
}

export async function watermarkVideo(
  file: File,
  logo: File,
  size: FrameSize,
  mark: Placement,
  opacity: number,
  signal: AbortSignal
) {
  const { ffmpeg, input, inputs, close } = await openLocalMedia(
    [file, logo],
    signal
  )
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const audio = await mapPrimaryAudioToAAC(ffmpeg, input)
    const graph = [
      `[0:${video.index}]scale=${size.width}:${size.height},setsar=1[base]`,
      `[1:v]format=rgba,scale=${mark.width}:${mark.height}:flags=lanczos,colorchannelmixer=aa=${opacity / 100}[logo]`,
      `[base][logo]overlay=${mark.x}:${mark.y}[out]`,
    ].join(";")
    const output = "watermarked.mp4"
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      "-f",
      "image2",
      "-c:v",
      "png",
      "-i",
      inputs[1]!,
      "-filter_complex",
      graph,
      "-map",
      "[out]",
      "-c:v",
      "libx264",
      "-bf",
      "0",
      "-preset",
      "veryfast",
      "-crf",
      "19",
      "-pix_fmt",
      "yuv420p",
      // Keep short variable-rate frame intervals when encoding a filtered stream.
      "-enc_time_base",
      video.time_base ?? "1:90000",
      "-fps_mode",
      "vfr",
      ...audio,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not export the watermarked video")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
