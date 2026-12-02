export const presets = ["sine", "square", "triangle", "sawtooth"] as const
export type Preset = (typeof presets)[number]

export type Harmonic = {
  amplitude: number
  phase: number
}

export function presetHarmonics(preset: Preset): Harmonic[] {
  return Array.from({ length: 8 }, (_, index) => {
    const n = index + 1
    const odd = n % 2 === 1
    switch (preset) {
      case "sine":
        return { amplitude: n === 1 ? 100 : 0, phase: 0 }
      case "square":
        return { amplitude: odd ? 100 / n : 0, phase: 0 }
      case "triangle":
        return {
          amplitude: odd ? 100 / n ** 2 : 0,
          phase: n % 4 === 3 ? 180 : 0,
        }
      case "sawtooth":
        return { amplitude: 100 / n, phase: odd ? 0 : 180 }
    }
  })
}

export function createWave(harmonics: readonly Harmonic[]) {
  const parts = harmonics.map(({ amplitude, phase }) => {
    const angle = (phase * Math.PI) / 180
    return {
      real: (Math.sin(angle) * amplitude) / 100,
      imaginary: (Math.cos(angle) * amplitude) / 100,
    }
  })

  const samples = Array.from({ length: 513 }, (_, index) => {
    const angle = (index * 2 * Math.PI) / 512
    return parts.reduce((sum, { real, imaginary }, harmonic) => {
      const offset = angle * (harmonic + 1)
      return sum + real * Math.cos(offset) + imaginary * Math.sin(offset)
    }, 0)
  })
  const scale = Math.max(1, ...samples.map((sample) => Math.abs(sample)))

  return {
    samples: samples.map((sample) => sample / scale),
    real: Float32Array.from([0, ...parts.map((part) => part.real / scale)]),
    imaginary: Float32Array.from([
      0,
      ...parts.map((part) => part.imaginary / scale),
    ]),
  }
}
