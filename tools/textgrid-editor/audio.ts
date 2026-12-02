export type Recording = {
  file: File
  duration: number
  peaks: { low: number; high: number }[]
}

export async function readRecording(file: File): Promise<Recording> {
  const context = new OfflineAudioContext(1, 1, 16000)
  const buffer = await context.decodeAudioData(await file.arrayBuffer())
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) =>
    buffer.getChannelData(index)
  )
  const count = Math.min(800, buffer.length)
  const peaks = Array.from({ length: count }, (_, index) => {
    const start = Math.floor((index * buffer.length) / count)
    const end = Math.floor(((index + 1) * buffer.length) / count)
    let low = 0
    let high = 0
    for (const channel of channels) {
      for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
        const sample = channel[sampleIndex]!
        low = Math.min(low, sample)
        high = Math.max(high, sample)
      }
    }
    return { low, high }
  })
  return { file, duration: buffer.duration, peaks }
}
