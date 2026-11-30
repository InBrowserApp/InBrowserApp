const presets = {
  light: { reduction: 8, floor: -42 },
  medium: { reduction: 12, floor: -35 },
  strong: { reduction: 18, floor: -30 },
}

export type Strength = keyof typeof presets
export const strengths = Object.keys(presets) as Strength[]

export function noiseReductionFilter(strength: Strength, sampleRate: number) {
  const { reduction, floor } = presets[strength]
  // FFmpeg 5.1 afftdn lags by two hops, each floor(sampleRate / 80) samples.
  const delay = 2 * Math.floor(sampleRate / 80)
  return [
    `apad=pad_len=${delay}`,
    `afftdn=nr=${reduction}:nf=${floor}`,
    `atrim=start_sample=${delay}`,
    "asetpts=PTS-STARTPTS",
  ].join(",")
}
