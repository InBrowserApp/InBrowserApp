import { parseBlocks } from "./blocks"
import { normalizeSubtitleInput, validateCues } from "./files"
import { clock } from "./time"
import type { Cue } from "./model"

export function parseSrtOrVtt(input: string) {
  const text = normalizeSubtitleInput(input)
  const format = /^WEBVTT(?:\s|$)/.test(text) ? "vtt" : "srt"
  const cues = parseBlocks(text, format)
  validateCues(cues)
  return cues.map((cue) => ({
    ...cue,
    ...srtTimes(cue),
    text: normalizeSrtCueText(cue.text),
  }))
}

function srtTimes({ start, end }: Cue) {
  const roundedStart = Math.round(start)
  return {
    start: roundedStart,
    end: Math.max(roundedStart + 1, Math.round(end)),
  }
}

function normalizeSrtCueText(text: string) {
  return text.replace(/\n(?:[^\S\n]*\n)+/g, "\n")
}

export function serializeSrt(cues: readonly Cue[]) {
  return cues
    .map((cue, index) => {
      const { start, end } = srtTimes(cue)
      return `${index + 1}\n${clock(start, ",")} --> ${clock(end, ",")}\n${normalizeSrtCueText(cue.text)}\n`
    })
    .join("\n")
}
