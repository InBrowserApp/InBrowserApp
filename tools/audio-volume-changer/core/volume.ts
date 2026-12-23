import { encodeWav } from "@workspace/pcm-audio"

export type VolumeRequest = { channels: Float32Array[]; gain: number }

export function adjust({ channels, gain }: VolumeRequest) {
  let peak = 0
  for (const channel of channels) {
    for (let i = 0; i < channel.length; i++)
      peak = Math.max(peak, Math.abs(channel[i]!))
  }
  if (!Number.isFinite(peak)) throw new Error("Invalid samples")
  if (!peak) return "silent" as const
  const applied = Math.min(gain, -20 * Math.log10(peak))
  const output = new Blob([encodeWav(channels, 48000, applied)], {
    type: "audio/wav",
  })
  return { output, applied }
}
