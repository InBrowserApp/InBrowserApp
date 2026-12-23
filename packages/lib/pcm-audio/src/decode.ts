export const shortAudioRate = 48000

export async function decodeShortAudio(file: File) {
  if (file.size > 64 * 1024 * 1024) return "unsupported"
  // Reject long compressed recordings before allocating the full PCM buffer.
  const media = new Audio()
  const url = URL.createObjectURL(file)
  try {
    const duration = await new Promise<number>((resolve, reject) => {
      media.preload = "metadata"
      media.onloadedmetadata = () => resolve(media.duration)
      media.onerror = reject
      media.src = url
    })
    if (!Number.isFinite(duration) || duration > 301) return "unsupported"
  } finally {
    URL.revokeObjectURL(url)
  }
  const context = new OfflineAudioContext(1, 1, shortAudioRate)
  const audio = await context.decodeAudioData(await file.arrayBuffer())
  if (audio.numberOfChannels > 2 || audio.length > shortAudioRate * 300)
    return "unsupported"
  return audio
}
