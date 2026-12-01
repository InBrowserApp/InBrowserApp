import { encodeWav } from "@workspace/pcm-audio"
import { sampleRate } from "./core/contour"

export function exampleAudio() {
  const samples = new Float32Array(sampleRate * 4)
  for (const [index, frequency] of [196, 246.94, 329.63].entries()) {
    const start = [0, 1.1, 2.75][index]!
    const length = sampleRate * 0.9
    for (let i = 0; i < length; i++) {
      const t = i / sampleRate
      const level = Math.min(1, t * 40, (0.9 - t) * 35) * 0.28
      const phase = 2 * Math.PI * frequency * t
      samples[Math.round(start * sampleRate) + i] =
        level * (Math.sin(phase) + 0.22 * Math.sin(phase * 2))
    }
  }
  return new File([encodeWav([samples], sampleRate, 0)], "Pitch example.wav", {
    type: "audio/wav",
  })
}
