import { clock, parseInputTime } from "@workspace/subtitles"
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
  const sourceStart = BigInt(s1)
  const sourceSpan = BigInt(s2 - s1)
  const videoSpan = BigInt(v2 - v1)
  const videoStart = BigInt(v1) * sourceSpan
  return {
    project(time) {
      const milliseconds = Math.round(time)
      if (!Number.isSafeInteger(milliseconds)) return NaN
      // Keep interpolation exact when a corrected time lands on half a millisecond.
      const numerator =
        videoStart + (BigInt(milliseconds) - sourceStart) * videoSpan
      const shifted = numerator + sourceSpan / 2n
      const rounded =
        shifted >= 0n
          ? shifted / sourceSpan
          : -((-shifted + sourceSpan - 1n) / sourceSpan)
      // Preserve which side of zero a sub-millisecond cue lands on.
      return rounded === 0n
        ? Number(numerator) / Number(sourceSpan)
        : Number(rounded)
    },
  }
}
