import { encodeWav } from "@workspace/pcm-audio"

export type Mode = "mix" | "left" | "right"

export function encodeMono(
  left: Float32Array,
  right: Float32Array,
  sampleRate: number,
  mode: Mode
) {
  if (mode === "left") return encodeWav([left], sampleRate, 0)
  if (mode === "right") return encodeWav([right], sampleRate, 0)

  const mix = new Float32Array(left.length)
  for (let i = 0; i < mix.length; i++) {
    mix[i] = (left[i]! + right[i]!) / 2
  }
  return encodeWav([mix], sampleRate, 0)
}
