import { openLocalMedia } from "@workspace/local-media"
import { SAMPLE_RATE } from "@workspace/local-speech"
import type { VideoFormat } from "./types"

async function openMedia<T>(
  file: File,
  signal: AbortSignal,
  run: (
    ffmpeg: Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"],
    input: string
  ) => Promise<T>
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    return await run(ffmpeg, input)
  } finally {
    close()
  }
}

export function readVideoAudio(file: File, signal: AbortSignal) {
  return openMedia(file, signal, async (ffmpeg, input) => {
    const output = "audio.f32"
    const status = await ffmpeg.exec([
      "-i",
      input,
      "-map",
      "0:a:0",
      "-ac",
      "1",
      "-ar",
      String(SAMPLE_RATE),
      "-af",
      "aresample=async=1:first_pts=0",
      "-f",
      "f32le",
      output,
    ])
    if (status !== 0) throw new Error("Audio extraction failed")
    const data = await ffmpeg.readFile(output)
    if (typeof data === "string" || !(data.buffer instanceof ArrayBuffer))
      throw new Error("Invalid PCM")
    return new Float32Array(data.buffer, data.byteOffset, data.byteLength / 4)
  })
}

export function embedSubtitles(
  file: File,
  srt: string,
  format: VideoFormat,
  signal: AbortSignal
) {
  return openMedia(file, signal, async (ffmpeg, input) => {
    const output = `subtitled.${format}`
    await ffmpeg.writeFile("subtitles.srt", new TextEncoder().encode(srt))
    const status = await ffmpeg.exec([
      "-i",
      input,
      "-i",
      "subtitles.srt",
      "-map",
      "0:V:0",
      "-map",
      "0:a?",
      "-map",
      "1:s:0",
      "-c:v",
      "copy",
      "-c:a",
      "copy",
      "-c:s",
      format === "mp4" ? "mov_text" : "srt",
      "-disposition:s:0",
      "default",
      output,
    ])
    if (status !== 0) throw new Error("Subtitle embedding failed")
    const data = await ffmpeg.readFile(output)
    if (typeof data === "string" || !(data.buffer instanceof ArrayBuffer))
      throw new Error("Invalid video output")
    return new Blob(
      [new Uint8Array(data.buffer, data.byteOffset, data.byteLength)],
      { type: format === "mp4" ? "video/mp4" : "video/x-matroska" }
    )
  })
}
