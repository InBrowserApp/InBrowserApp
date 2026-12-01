import { encodeWav } from "@workspace/pcm-audio"

type Signal =
  | { kind: "tone"; frequency: number }
  | { kind: "sweep"; startFrequency: number; endFrequency: number }
  | { kind: "whiteNoise" }

type Settings = {
  signal: Signal
  duration: number
  level: number
  channel: "both" | "left" | "right"
}

const sampleRate = 48_000
const fadeFrames = sampleRate * 0.005

function generator(signal: Signal, duration: number, random: () => number) {
  if (signal.kind === "whiteNoise") return () => random() * 2 - 1

  const start =
    signal.kind === "tone" ? signal.frequency : signal.startFrequency
  const end = signal.kind === "sweep" ? signal.endFrequency : start
  const sweepRate = Math.log(end / start) / duration
  const phaseRate = 2 * Math.PI * start
  if (sweepRate === 0) return (time: number) => Math.sin(phaseRate * time)

  // Integrate the exponentially changing frequency to keep the phase continuous.
  return (time: number) =>
    Math.sin((phaseRate / sweepRate) * Math.expm1(sweepRate * time))
}

function generateWav(settings: Settings, random = Math.random) {
  const frames = settings.duration * sampleRate
  const amplitude = settings.level / 100
  const sample = generator(settings.signal, settings.duration, random)
  const samples = new Float32Array(frames)
  for (let frame = 0; frame < frames; frame++) {
    const fade = Math.min(
      1,
      frame / fadeFrames,
      (frames - 1 - frame) / fadeFrames
    )
    samples[frame] = amplitude * fade * sample(frame / sampleRate)
  }

  if (settings.channel === "both") {
    return encodeWav([samples, samples], sampleRate, 0)
  }
  const silence = new Float32Array(frames)
  const channels =
    settings.channel === "left" ? [samples, silence] : [silence, samples]
  return encodeWav(channels, sampleRate, 0)
}

export { generateWav, sampleRate }
export type { Settings, Signal }
