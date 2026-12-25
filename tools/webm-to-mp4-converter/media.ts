import { openLocalMedia } from "@workspace/local-media"
import {
  inspectVideoTrack,
  mapPrimaryAudioToAAC,
} from "@workspace/local-media/frame"

export async function convertVideo(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const audio = await mapPrimaryAudioToAAC(ffmpeg, input)
    const output = "converted.mp4"
    // MediaRecorder streams may omit duration and have irregular frame intervals.
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-f",
      "matroska",
      "-i",
      input,
      "-map",
      `0:${video.index}`,
      "-vf",
      "pad=ceil(iw/2)*2:ceil(ih/2)*2",
      "-fps_mode",
      "vfr",
      "-enc_time_base",
      "1:1000",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      ...audio,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not convert WebM")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
