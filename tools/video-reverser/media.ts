import { openLocalMedia } from "@workspace/local-media"
import {
  displaySize,
  inspectVideoTrack,
  mapPrimaryAudioToAAC,
  scaledDisplaySize,
} from "@workspace/local-media/frame"

const maxSeconds = 15
const fps = 24

export async function reverseVideo(
  file: File,
  sound: boolean,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const video = await inspectVideoTrack(ffmpeg, input)
    const { durationSeconds: duration, offset } = video
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error("Unknown video duration")
    if (duration > maxSeconds) return null
    const { width, height } = scaledDisplaySize(displaySize(video), 960)
    const audio = sound ? await mapPrimaryAudioToAAC(ffmpeg, input) : []
    // Reverse buffers its entire input. Limit decoded frames and samples upstream.
    const vf = [
      "setpts=PTS-STARTPTS",
      `fps=${fps}:eof_action=pass`,
      `trim=end_frame=${maxSeconds * fps}`,
      `scale=${width}:${height}`,
      "setsar=1",
      "format=yuv420p",
      "reverse",
    ].join(",")
    if (audio.length) {
      const samples = Math.max(1, Math.round(48000 * duration))
      audio.push(
        "-af",
        `aresample=48000:async=1:first_pts=0,aformat=channel_layouts=stereo,apad=whole_len=${samples},atrim=end_sample=${samples},areverse`
      )
    }
    const output = "reversed.mp4"
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      ...(offset > 0 ? ["-ss", String(offset)] : []),
      "-t",
      String(maxSeconds),
      "-i",
      input,
      "-map",
      `0:${video.index}`,
      "-vf",
      vf,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      ...audio,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not reverse video")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    close()
  }
}
