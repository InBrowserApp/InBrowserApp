import { openLocalMedia } from "@workspace/local-media"

import { formatArgs, formats, readSourceAudio } from "./core/formats"
import type { Format } from "./core/formats"

export async function openLosslessAudio(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probe = "probe.json"
    // This FFmpeg core can return -1 after successfully writing ffprobe output.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "a:0",
      "-show_entries",
      "format=format_name:stream=codec_name,bits_per_sample,bits_per_raw_sample,sample_rate,channels",
      "-of",
      "json",
      input,
      "-o",
      probe,
    ])
    const info = readSourceAudio(
      (await ffmpeg.readFile(probe, "utf8")) as string
    )
    if (!info) {
      close()
      return null
    }

    return {
      info,
      async convert(target: Format) {
        const { extension, mime } = formats[target]
        const output = `audio.${extension}`
        const status = await ffmpeg.exec([
          "-i",
          input,
          "-map",
          "0:a:0",
          ...formatArgs(target, info.bitDepth),
          output,
        ])
        if (status !== 0) throw new Error("Audio conversion failed")
        const bytes = (await ffmpeg.readFile(
          output,
          "binary"
        )) as Uint8Array<ArrayBuffer>
        await ffmpeg.deleteFile(output)
        return new Blob([bytes], { type: mime })
      },
    }
  } catch (error) {
    close()
    throw error
  }
}

export type LosslessAudio = NonNullable<
  Awaited<ReturnType<typeof openLosslessAudio>>
>
