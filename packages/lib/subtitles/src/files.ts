import { SubtitleError, type Cue } from "./model"
import { plainText } from "./text"

export function normalizeSubtitleLines(input: string) {
  return input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n")
}

export function normalizeSubtitleInput(input: string) {
  const text = normalizeSubtitleLines(input).trim()
  if (!text) throw new SubtitleError("empty")
  return text
}

export function validateCueTiming(cues: readonly Cue[]) {
  if (!cues.length) throw new SubtitleError("noCues")
  if (
    cues.some(
      (cue) =>
        !Number.isFinite(cue.start) ||
        !Number.isFinite(cue.end) ||
        cue.start < 0 ||
        cue.end <= cue.start
    )
  )
    throw new SubtitleError("timing")
}

export function validateCues(cues: readonly Cue[]) {
  validateCueTiming(cues)
  if (cues.some((cue) => !plainText(cue.text).trim()))
    throw new SubtitleError("invalid")
}

export function decodeFile(bytes: ArrayBuffer, encoding = "auto") {
  const data = new Uint8Array(bytes)
  const selected =
    encoding === "auto"
      ? data[0] === 0xff && data[1] === 0xfe
        ? "utf-16le"
        : data[0] === 0xfe && data[1] === 0xff
          ? "utf-16be"
          : "utf-8"
      : encoding
  try {
    return new TextDecoder(selected, { fatal: true }).decode(data)
  } catch {
    throw new SubtitleError("encodingError")
  }
}
