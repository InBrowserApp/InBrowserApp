import { openLocalMedia } from "@workspace/local-media"

import { noiseReductionFilter } from "./core/filter"
import type { Strength } from "./core/filter"

export async function reduceNoise(
  file: File,
  strength: Strength,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probe = "audio.json"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "a:0",
      "-show_entries",
      "stream=sample_rate",
      "-of",
      "json",
      input,
      "-o",
      probe,
    ])
    const details = JSON.parse(
      (await ffmpeg.readFile(probe, "utf8")) as string
    ) as {
      streams?: Array<{ sample_rate?: string }>
    }
    const sampleRate = Number(details.streams?.[0]?.sample_rate)
    if (!Number.isInteger(sampleRate) || sampleRate < 80)
      throw new Error("Missing audio sample rate")

    const output = "cleaned.wav"
    const status = await ffmpeg.exec([
      "-i",
      input,
      "-map",
      "0:a:0",
      "-af",
      noiseReductionFilter(strength, sampleRate),
      "-c:a",
      "pcm_s16le",
      output,
    ])
    if (status !== 0) throw new Error("Audio filtering failed")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "audio/wav" })
  } finally {
    close()
  }
}
