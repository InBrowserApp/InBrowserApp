export function createStrum(context: AudioContext, pitches: number[]) {
  const duration = 1.4
  const sampleRate = context.sampleRate
  const buffer = context.createBuffer(
    1,
    Math.ceil(duration * sampleRate),
    sampleRate
  )
  const samples = buffer.getChannelData(0)

  for (const [string, pitch] of pitches.entries()) {
    const frequency = 440 * 2 ** ((pitch - 69) / 12)
    const attack = Math.round(string * 0.038 * sampleRate)
    const angularStep = (2 * Math.PI * frequency) / sampleRate
    for (let index = attack; index < samples.length; index++) {
      const time = (index - attack) / sampleRate
      const phase = (index - attack) * angularStep
      const envelope = Math.min(time / 0.005, 1) * Math.exp(-5 * time)
      const overtone = Math.sin(2 * phase) * 0.27 + Math.sin(3 * phase) * 0.12
      samples[index]! += (Math.sin(phase) + overtone) * envelope * 0.095
    }
  }

  const source = context.createBufferSource()
  source.buffer = buffer
  source.connect(context.destination)
  return source
}
