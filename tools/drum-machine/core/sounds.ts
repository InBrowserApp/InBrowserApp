import type { Drum } from "./pattern"

const durations: Record<Drum, number> = {
  kick: 0.46,
  snare: 0.26,
  clap: 0.22,
  hat: 0.1,
}
const tau = Math.PI * 2

export function drumSamples(drum: Drum, rate: number) {
  const length = Math.round(rate * durations[drum])
  const samples = new Float32Array(length)
  let seed = 171_729
  let low = 0
  const filter = 1 - Math.exp((-tau * (drum === "hat" ? 4400 : 650)) / rate)

  for (let i = 0; i < samples.length; i++) {
    const time = i / rate
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const noise = seed / 0x80000000 - 1
    low += filter * (noise - low)
    const high = noise - low
    let value: number
    switch (drum) {
      case "kick": {
        const cycles = 47 * time + 3.15 * (1 - Math.exp(-time / 0.035))
        value =
          0.65 * Math.sin(tau * cycles) * Math.exp(-time * 14) +
          0.09 * high * Math.exp(-time * 155)
        break
      }
      case "snare":
        value =
          0.35 * high * Math.exp(-time * 22) +
          0.23 * Math.sin(tau * 174 * time) * Math.exp(-time * 42)
        break
      case "clap": {
        // Small bursts at 0, 11, and 22 ms give the clap its uneven attack.
        const burst =
          Math.exp(-time * 34) +
          (time >= 0.011 ? Math.exp(-(time - 0.011) * 69) : 0) +
          (time >= 0.022 ? Math.exp(-(time - 0.022) * 81) : 0)
        value = 0.23 * high * burst
        break
      }
      case "hat":
        value = 0.26 * high * Math.exp(-time * 47)
        break
    }
    const edge = Math.min(1, time * 1000, (length - 1 - i) / (rate * 0.012))
    samples[i] = value * edge
  }
  return samples
}
