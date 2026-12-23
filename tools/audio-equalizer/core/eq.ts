import { encodeWav } from "@workspace/pcm-audio"

export const bands = [80, 250, 1000, 4000, 10000]
export const presets = {
  flat: [0, 0, 0, 0, 0],
  bass: [6, 2, 0, 0, 0],
  voice: [-4, -3, 1, 3, 0],
  treble: [0, 0, 0, 2, 5],
}
const rate = 48000

export async function decode(file: File) {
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
  const context = new OfflineAudioContext(1, 1, rate)
  const audio = await context.decodeAudioData(await file.arrayBuffer())
  if (audio.numberOfChannels > 2 || audio.length > rate * 300)
    return "unsupported"
  return audio
}

export async function equalize(audio: AudioBuffer, gains: number[]) {
  const context = new OfflineAudioContext(
    audio.numberOfChannels,
    audio.length,
    rate
  )
  const source = context.createBufferSource()
  source.buffer = audio
  let previous: AudioNode = source
  bands.forEach((frequency, i) => {
    if (!gains[i]) return
    const filter = context.createBiquadFilter()
    filter.type =
      i === 0 ? "lowshelf" : i === bands.length - 1 ? "highshelf" : "peaking"
    filter.frequency.value = frequency
    filter.gain.value = gains[i]!
    previous.connect(filter)
    previous = filter
  })
  previous.connect(context.destination)
  source.start()
  const rendered = await context.startRendering()
  const channels = Array.from({ length: rendered.numberOfChannels }, (_, i) =>
    rendered.getChannelData(i)
  )
  let peak = 0
  for (const channel of channels) {
    for (let i = 0; i < channel.length; i++)
      peak = Math.max(peak, Math.abs(channel[i]!))
  }
  if (!Number.isFinite(peak)) throw new Error("Invalid samples")
  const reduction = peak > 1 ? 1 + 20 * Math.log10(peak) : 0
  const output = new Blob([encodeWav(channels, rate, -reduction)], {
    type: "audio/wav",
  })
  return { output, reduction }
}
