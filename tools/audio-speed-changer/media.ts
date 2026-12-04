import { openLocalMedia } from "@workspace/local-media"
import type { Format } from "./types"

type Options = { speed: number; preservePitch: boolean; format: Format }
const sampleRate = 48_000

export async function renderAudio(
  file: File,
  options: Options,
  signal: AbortSignal
) {
  const { speed, preservePitch, format } = options
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const output = `adjusted.${format}`
    const filters: string[] = []
    if (speed !== 1) {
      filters.push(
        preservePitch
          ? `atempo=${speed}`
          : `aresample=${sampleRate},asetrate=${Math.round(sampleRate * speed)},aresample=${sampleRate}`
      )
    }
    if (format === "mp3") filters.push("aformat=channel_layouts=mono|stereo")
    const codec =
      format === "mp3"
        ? ["-c:a", "libmp3lame", "-b:a", "192k"]
        : ["-c:a", "pcm_s16le"]
    const status = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-protocol_whitelist",
      "file",
      "-i",
      input,
      "-map",
      "0:a:0",
      ...(filters.length ? ["-af", filters.join(",")] : []),
      ...codec,
      output,
    ])
    if (status !== 0) throw new Error("Could not export adjusted audio")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    signal.throwIfAborted()
    const dot = file.name.lastIndexOf(".")
    const stem = dot > 0 ? file.name.slice(0, dot) : file.name
    return new File([bytes], `${stem}-${speed}x.${format}`, {
      type: format === "mp3" ? "audio/mpeg" : "audio/wav",
    })
  } finally {
    close()
  }
}
