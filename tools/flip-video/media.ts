import { openLocalMedia } from "@workspace/local-media"
import { inspectVideoTrack } from "@workspace/local-media/frame"

export type Direction = "horizontal" | "vertical"
export async function flipVideo(
  file: File,
  direction: Direction,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const filter = direction === "horizontal" ? "hflip" : "vflip"
    const output = "flipped.mp4"
    // MediaRecorder streams may omit duration and have irregular frame intervals.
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
      filter + ",pad=ceil(iw/2)*2:ceil(ih/2)*2",
      "-fps_mode",
      "vfr",
      "-enc_time_base",
      video.time_base ?? "1:90000",
      "-bf",
      "0",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-c:a",
      "aac",
      "-b:a",
      "160k",
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not flip video")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
