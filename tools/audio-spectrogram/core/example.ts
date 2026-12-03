import { encodeWav } from "@workspace/pcm-audio"

import { SAMPLE_RATE } from "./spectrogram"

export function createExample(name: string) {
  const duration = 8
  const samples = new Float32Array(duration * SAMPLE_RATE)
  let seed = 42
  for (let i = 0; i < samples.length; i++) {
    const time = i / SAMPLE_RATE
    const sweepTime = time - 2
    const fade = Math.min(1, time * 5, (duration - time) * 5)
    const hum = fade * 0.12 * Math.sin(2 * Math.PI * 60 * time)
    const sweep =
      sweepTime > 0 && sweepTime < 4
        ? 0.28 *
          Math.sin(Math.PI * (sweepTime / 4)) *
          Math.sin(2 * Math.PI * (420 * sweepTime + 160 * sweepTime ** 2))
        : 0
    const pulse = Math.max(0, 1 - Math.abs(time - 6.5) * 12)
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const noise = (seed / 0x80000000 - 1) * (0.003 * fade + 0.3 * pulse)
    samples[i] = hum + sweep + noise
  }
  return new File([encodeWav([samples], SAMPLE_RATE, 0)], name, {
    type: "audio/wav",
  })
}
