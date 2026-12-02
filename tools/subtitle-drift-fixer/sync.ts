import { parseDecimalText } from "@workspace/localized-number"
import { clock, parseTime } from "@workspace/subtitles"
import type { Cue } from "@workspace/subtitles"

type Point = { subtitleTime: string; videoTime: string }
export type SyncPoints = { first: Point; second: Point }

export function initialPoints(cues: readonly Cue[]): SyncPoints {
  let first = cues[0]!
  let last = first
  for (const cue of cues) {
    if (cue.start < first.start) first = cue
    if (cue.start > last.start) last = cue
  }
  return {
    first: { subtitleTime: clock(first.start), videoTime: "" },
    second: {
      subtitleTime: clock(last.start === first.start ? last.end : last.start),
      videoTime: "",
    },
  }
}

const decimal = /^\d+(?:\.\d{1,3})?$/

function timePart(raw: string, language: string) {
  const portable = raw.trim().replace(",", ".")
  if (decimal.test(portable)) return portable
  const localized = parseDecimalText(raw.trim(), language)
  return localized.kind === "valid" && decimal.test(localized.value)
    ? localized.value
    : undefined
}

function parseInputTime(input: string, language: string) {
  const parts = input
    .normalize("NFKC")
    .split(":")
    .map((part) => timePart(part, language))
  const seconds = parts.at(-1)
  if (!seconds || parts.length > 3 || parts.some((part) => part === undefined))
    return undefined
  try {
    const [whole, fraction] = seconds.split(".")
    const clockSeconds = String(Number(whole)).padStart(2, "0")
    const normalized = fraction ? `${clockSeconds}.${fraction}` : clockSeconds
    const value =
      parts.length === 1
        ? Number(seconds) * 1000
        : parseTime([...parts.slice(0, -1), normalized].join(":"))
    const rounded = Math.round(value)
    return Number.isSafeInteger(rounded) ? rounded : undefined
  } catch {
    return undefined
  }
}

export function referenceCue(
  cues: readonly Cue[],
  input: string,
  language: string
) {
  const time = parseInputTime(input, language)
  if (time === undefined) return undefined
  return (
    cues.find((cue) => cue.start === time) ??
    cues.find((cue) => cue.start < time && cue.end >= time)
  )
}

type Correction =
  | { problem: "addTimes" | "invalidTimes" | "orderError" }
  | { project: (milliseconds: number) => number }

export function makeCorrection(
  { first, second }: SyncPoints,
  language: string
): Correction {
  const values = [
    first.subtitleTime,
    first.videoTime,
    second.subtitleTime,
    second.videoTime,
  ]
  if (values.some((value) => !value.trim())) return { problem: "addTimes" }
  const [s1, v1, s2, v2] = values.map((value) =>
    parseInputTime(value, language)
  )
  if (
    s1 === undefined ||
    v1 === undefined ||
    s2 === undefined ||
    v2 === undefined
  )
    return { problem: "invalidTimes" }
  if (s2 <= s1 || v2 <= v1) return { problem: "orderError" }
  const rate = (v2 - v1) / (s2 - s1)
  return { project: (time) => v1 + (time - s1) * rate }
}
