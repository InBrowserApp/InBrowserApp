import { openLocalMedia } from "@workspace/local-media"
import { encodingArguments, formats, outputNames } from "./formats"
import type { Format } from "./formats"

export async function convertBatch(
  files: File[],
  format: Format,
  bitrate: number,
  signal: AbortSignal,
  onStart: (index: number) => void,
  onResult: (index: number, output: File | null) => void
) {
  const names = outputNames(files, format)
  const { mime } = formats[format]
  const encoder = encodingArguments(format, bitrate)
  const { ffmpeg, inputs, close } = await openLocalMedia(files, signal)
  try {
    for (const [index, input] of inputs.entries()) {
      signal.throwIfAborted()
      onStart(index)
      const output = `converted-${index}.${format}`
      let result: File | null = null
      try {
        const status = await ffmpeg.exec([
          "-protocol_whitelist",
          "file",
          "-i",
          input,
          "-map",
          "0:a:0",
          ...encoder,
          output,
        ])
        if (status === 0) {
          const bytes = (await ffmpeg.readFile(
            output,
            "binary"
          )) as Uint8Array<ArrayBuffer>
          result = new File([bytes], names[index]!, { type: mime })
        }
      } catch {
        signal.throwIfAborted()
      } finally {
        // FFmpeg can leave a partial file on failure or create no file at all.
        if (!signal.aborted) await ffmpeg.deleteFile(output).catch(() => {})
      }
      signal.throwIfAborted()
      onResult(index, result)
    }
  } finally {
    close()
  }
}
