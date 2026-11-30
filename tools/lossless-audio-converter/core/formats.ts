export const formats = {
  flac: { label: "FLAC", extension: "flac", mime: "audio/flac" },
  wav: { label: "WAV", extension: "wav", mime: "audio/wav" },
  alac: { label: "ALAC (M4A)", extension: "m4a", mime: "audio/mp4" },
}

export type Format = keyof typeof formats
type BitDepth = 16 | 24

export type SourceAudio = {
  format: Format
  bitDepth: BitDepth
  sampleRate: number
  channels: number
}

type Probe = {
  format?: { format_name?: string }
  streams?: Array<{
    codec_name?: string
    bits_per_sample?: number
    bits_per_raw_sample?: string
    sample_rate?: string
    channels?: number
  }>
}

export function readSourceAudio(probeJson: string): SourceAudio | null {
  const { format, streams } = JSON.parse(probeJson) as Probe
  const stream = streams?.[0]
  if (!stream) return null

  const codec = stream.codec_name
  const container = format?.format_name
  const bitDepth = Number(stream.bits_per_raw_sample) || stream.bits_per_sample
  const sampleRate = Number(stream.sample_rate)
  const channels = Number(stream.channels)
  if (
    (bitDepth !== 16 && bitDepth !== 24) ||
    !Number.isInteger(sampleRate) ||
    sampleRate <= 0 ||
    !Number.isInteger(channels) ||
    channels <= 0
  ) {
    return null
  }

  let source: Format
  if (container === "wav" && (codec === "pcm_s16le" || codec === "pcm_s24le")) {
    source = "wav"
  } else if (container === "flac" && codec === "flac") {
    source = "flac"
  } else if (container?.split(",").includes("m4a") && codec === "alac") {
    source = "alac"
  } else {
    return null
  }
  return { format: source, bitDepth, sampleRate, channels }
}

export function formatArgs(target: Format, bitDepth: BitDepth) {
  if (target === "wav") return ["-c:a", `pcm_s${bitDepth}le`]
  const sampleFormat = bitDepth === 16 ? "s16" : "s32"
  return [
    "-c:a",
    target,
    "-sample_fmt",
    sampleFormat + (target === "alac" ? "p" : ""),
  ]
}
