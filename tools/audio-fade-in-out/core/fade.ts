import { parseDecimalText } from "@workspace/localized-number"
import { shortAudioRate as rate } from "@workspace/pcm-audio/decode"

export type Fades = { fadeIn: number; fadeOut: number }
export type Request = Fades & { channels: Float32Array[] }

export function frames(raw: string, lang: string) {
  const n = parseDecimalText(raw, lang, { allowGrouping: false })
  if (n.kind !== "valid" || !/^\+?\d+(?:\.\d{0,3})?$/.test(n.value)) return null
  return Math.round(Number(n.value) * rate)
}

export function validate(
  fadeIn: number | null,
  fadeOut: number | null,
  length: number
) {
  if (fadeIn === null || fadeOut === null) return "invalid"
  if (fadeIn + fadeOut > length) return "overlap"
  if (!fadeIn && !fadeOut) return "zero"
  return { fadeIn, fadeOut }
}

// The worker receives private copies of the decoded channels.
export function applyFades({ channels, fadeIn, fadeOut }: Request) {
  for (const samples of channels) {
    for (let i = 0; i < fadeIn; i++)
      samples[i] = samples[i]! * (i / (fadeIn - 1))
    for (let i = 0; i < fadeOut; i++) {
      const j = samples.length - 1 - i
      samples[j] = samples[j]! * (i / (fadeOut - 1))
    }
  }
}
