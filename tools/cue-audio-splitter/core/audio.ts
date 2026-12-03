export type AudioInfo = {
  format: "flac" | "wav"
  depth: 16 | 24
  rate: number
  samples: number
}

type Probe = {
  format?: { format_name?: string }
  streams?: {
    codec_name?: string
    bits_per_sample?: number
    bits_per_raw_sample?: string
    sample_rate?: string
    time_base?: string
    duration_ts?: number
  }[]
}

export function readAudioInfo(json: string): AudioInfo | null {
  const probe = JSON.parse(json) as Probe
  const stream = probe.streams?.[0]
  if (!stream) return null

  const rate = Number(stream.sample_rate)
  const depth = Number(stream.bits_per_raw_sample) || stream.bits_per_sample
  const samples = stream.duration_ts ?? 0
  const format = probe.format?.format_name
  if (
    !Number.isSafeInteger(rate) ||
    rate < 75 ||
    (depth !== 16 && depth !== 24) ||
    !Number.isSafeInteger(samples) ||
    samples <= 0 ||
    stream.time_base !== `1/${rate}`
  )
    return null

  const codec = stream.codec_name
  if (format === "flac" && codec === "flac")
    return { format, depth, rate, samples }
  if (format === "wav" && codec === `pcm_s${depth}le`) {
    return { format, depth, rate, samples }
  }
  return null
}
