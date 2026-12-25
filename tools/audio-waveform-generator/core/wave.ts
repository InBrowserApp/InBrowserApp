const bins = 2400

export function envelope(channels: Float32Array[]) {
  const levels = new Float32Array(bins)
  const length = channels[0]!.length
  let peak = 0
  // Take absolute peaks before combining channels so opposite phases survive.
  for (const channel of channels) {
    for (let i = 0; i < bins; i++) {
      const start = Math.floor((i * length) / bins)
      const end = Math.max(start + 1, Math.floor(((i + 1) * length) / bins))
      let high = levels[i]!
      for (let j = start; j < end; j++)
        high = Math.max(high, Math.abs(channel[j]!))
      levels[i] = high
      peak = Math.max(peak, high)
    }
  }
  if (!Number.isFinite(peak)) return "error"
  if (!peak) return "silent"
  return levels.map((n) => n / peak)
}

export function waveform(levels: Float32Array, bars: boolean, height: number) {
  const step = bars ? 16 : 1
  const mid = height / 2
  let path = ""
  for (let x = 0; x < bins; x += step) {
    const peak = Math.max(...levels.subarray(x, x + step))
    const half = Math.max(bars ? 5 : 1, Math.round(peak * mid))
    const width = bars ? 10 : 1
    const left = x + (step - width) / 2
    path += `M${left} ${mid - half}h${width}v${half * 2}h-${width}Z`
  }
  return path
}
