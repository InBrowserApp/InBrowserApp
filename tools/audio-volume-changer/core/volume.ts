import { shortAudioRate as rate } from "@workspace/pcm-audio/decode"
import { encodeWav, samplePeak } from "@workspace/pcm-audio"

export type VolumeRequest = { channels: Float32Array[]; gain: number }

export function adjust({ channels, gain }: VolumeRequest) {
  const peak = samplePeak(channels)
  if (!peak) return "silent" as const
  const applied = Math.min(gain, -20 * Math.log10(peak))
  const output = new Blob([encodeWav(channels, rate, applied)], {
    type: "audio/wav",
  })
  return { output, applied }
}
