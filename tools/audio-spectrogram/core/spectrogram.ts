import { createPowerSpectrum } from "@workspace/pcm-audio/fft"

export const SAMPLE_RATE = 48_000
export const MIN_FREQUENCY = 20
export const MAX_FREQUENCY = SAMPLE_RATE / 2
export const MIN_LEVEL = -90
export const ROWS = 256
const FFT_SIZE = 8192
const HOP = FFT_SIZE / 2
const MAX_COLUMNS = 1152
const BIN_HZ = SAMPLE_RATE / FFT_SIZE
const frequencyRatio = MAX_FREQUENCY / MIN_FREQUENCY

// Row zero is at the top of the plot and represents the highest frequencies.
export function frequencyAtHeight(height: number) {
  return MIN_FREQUENCY * frequencyRatio ** (1 - height)
}

export function heightAtFrequency(frequency: number) {
  return 1 - Math.log(frequency / MIN_FREQUENCY) / Math.log(frequencyRatio)
}

export function analyzeSpectrogram(channels: Float32Array[]) {
  const length = channels[0]!.length
  const frameLength = Math.min(FFT_SIZE, length)
  const windows = length === 1 ? 1 : Math.max(2, Math.ceil(length / HOP))
  const columns = Math.min(MAX_COLUMNS, windows)
  const bins = FFT_SIZE / 2 + 1
  const fft = createPowerSpectrum(FFT_SIZE, frameLength)
  const channelPower = new Float64Array(bins)
  const framePower = new Float64Array(bins)
  const columnPower = new Float64Array(bins)
  const padded = new Float32Array(frameLength)
  const levels = new Float32Array(columns * ROWS)
  const gain = frameLength === 1 ? 1 : frameLength / 2
  const scale = (2 / gain) ** 2 / channels.length
  const rowBins = Array.from({ length: ROWS }, (_, row) => {
    const first = Math.round(frequencyAtHeight((row + 1) / ROWS) / BIN_HZ)
    const last = Math.round(frequencyAtHeight(row / ROWS) / BIN_HZ)
    return { first, last }
  })

  for (let column = 0; column < columns; column++) {
    columnPower.fill(0)
    const startWindow = Math.ceil((column * windows) / columns - 0.5)
    const endWindow = Math.ceil(((column + 1) * windows) / columns - 0.5)
    for (let window = startWindow; window < endWindow; window++) {
      // Center each window in its time slice and pad the start and end of the recording.
      const center = Math.floor(((window + 0.5) * length) / windows)
      const start = center - Math.floor(frameLength / 2)
      const end = start + frameLength
      framePower.fill(0)
      for (const samples of channels) {
        if (start < 0 || end > length) {
          padded.fill(0)
          padded.set(
            samples.subarray(Math.max(0, start), Math.min(end, length)),
            Math.max(0, -start)
          )
          fft(padded, 0, channelPower)
        } else {
          fft(samples, start, channelPower)
        }
        for (let bin = 0; bin < bins; bin++) {
          framePower[bin]! += channelPower[bin]!
        }
      }
      for (let bin = 0; bin < bins; bin++) {
        columnPower[bin] = Math.max(columnPower[bin]!, framePower[bin]!)
      }
    }

    for (const [row, { first, last }] of rowBins.entries()) {
      let peak = 0
      for (let bin = first; bin <= last; bin++) {
        // The Nyquist bin has no mirrored negative-frequency component.
        const power = columnPower[bin]! / (bin === bins - 1 ? 4 : 1)
        peak = Math.max(peak, power)
      }
      levels[row * columns + column] = Math.max(
        MIN_LEVEL,
        10 * Math.log10(peak * scale)
      )
    }
  }

  return { levels, columns, duration: length / SAMPLE_RATE }
}

export type Spectrogram = ReturnType<typeof analyzeSpectrogram>
