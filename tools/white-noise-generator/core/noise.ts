export const colors = ["white", "pink", "brown"] as const
export type Color = (typeof colors)[number]

function fillNoise(buffer: AudioBuffer) {
  const rate = buffer.sampleRate
  const white = buffer.getChannelData(0)
  const pink = buffer.getChannelData(1)
  const brown = buffer.getChannelData(2)
  for (let i = 0; i < white.length; i++) white[i] = 2 * Math.random() - 1
  // Sum octave-spaced low-pass filters with equal energy per octave.
  // The 20 Hz stage also supplies brown noise with a low-frequency cutoff.
  // Run the end of the loop through each filter first so its state wraps smoothly.
  for (let hz = 5; hz < rate / 2; hz *= 2) {
    const alpha = 1 - Math.exp((-2 * Math.PI * hz) / rate)
    const weight = 1 / Math.sqrt(alpha)
    let state = 0
    for (let i = white.length - Math.floor(rate * 0.4); i < white.length; i++)
      state += alpha * (white[i]! - state)
    for (let i = 0; i < white.length; i++) {
      state += alpha * (white[i]! - state)
      pink[i] = pink[i]! + weight * state
      if (hz === 20) brown[i] = state
    }
  }
  // Match RMS, with headroom for peaks and for crossfading.
  for (const samples of [white, pink, brown]) {
    let sum = 0
    for (let i = 0; i < samples.length; i++) sum += samples[i]! ** 2
    const scale = 0.1 / Math.sqrt(sum / samples.length)
    for (let i = 0; i < samples.length; i++) samples[i] = samples[i]! * scale
  }
}

export function play(
  context: AudioContext,
  minutes: number,
  color: Color,
  volume: number,
  ended: () => void
) {
  // Use the output rate on common devices, but cap memory on high-rate interfaces.
  const rate = Math.min(48000, context.sampleRate)
  const buffer = context.createBuffer(colors.length, rate * 20, rate)
  fillNoise(buffer)
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  const split = context.createChannelSplitter(colors.length)
  source.connect(split)
  const level = context.createGain()
  level.gain.value = volume / 100
  const fade = context.createGain()
  level.connect(fade).connect(context.destination)
  const channels = colors.map((key, index) => {
    const gain = context.createGain()
    gain.gain.value = key === color ? 1 : 0
    split.connect(gain, index)
    gain.connect(level)
    return gain.gain
  })
  const now = context.currentTime
  fade.gain.setValueAtTime(0, now)
  fade.gain.linearRampToValueAtTime(1, now + 0.25)
  source.onended = ended
  source.start(now)
  const end = now + minutes * 60
  if (minutes) {
    fade.gain.setValueAtTime(1, end - 2)
    fade.gain.linearRampToValueAtTime(0, end)
    source.stop(end)
  }
  return {
    context,
    end,
    change(next: Color) {
      channels.forEach((gain, i) =>
        gain.setTargetAtTime(
          colors[i] === next ? 1 : 0,
          context.currentTime,
          0.04
        )
      )
    },
    volume(value: number) {
      level.gain.setTargetAtTime(value / 100, context.currentTime, 0.015)
    },
    stop() {
      source.onended = null
      level.gain.setTargetAtTime(0, context.currentTime, 0.006)
      window.setTimeout(() => void context.close(), 60)
    },
  }
}
