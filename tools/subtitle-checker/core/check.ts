import { readCues } from "./read"

type Cue = ReturnType<typeof readCues>[number]
type TimedCue = Cue & { start: number; end: number }
type Issue =
  | {
      kind:
        | "invalidTiming"
        | "missingSeparator"
        | "invalidDuration"
        | "empty"
        | "order"
    }
  | { kind: "overlap"; related: number }
  | {
      kind: "tooFast" | "tooShortDuration" | "tooLongDuration"
      value: number
      limit: number
    }
  | { kind: "tooLong"; value: number; limit: number; textLine: number }

export type Limits = {
  speed: number
  lineLength: number
  minDuration: number
  maxDuration: number
}

export const defaultLimits: Limits = {
  speed: 20,
  lineLength: 42,
  minDuration: 0.834,
  maxDuration: 7,
}

const graphemes =
  "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : undefined

function characterCount(text: string) {
  let count = 0
  for (const _character of graphemes?.segment(text) ?? text) count++
  return count
}

// A cue needs one overlapping partner to locate the collision. Retaining the
// active cue with the farthest end also catches nested and out-of-order cues.
function findOverlaps(cues: TimedCue[]) {
  const overlaps = new Map<number, number>()
  let active: TimedCue | undefined
  for (const cue of cues.sort((a, b) => a.start - b.start)) {
    if (active && cue.start < active.end) {
      if (!overlaps.has(active.number)) overlaps.set(active.number, cue.number)
      overlaps.set(cue.number, active.number)
    }
    if (!active || cue.end > active.end) active = cue
  }
  return overlaps
}

function hasValidTiming(cue: Cue): cue is TimedCue {
  return cue.start !== undefined && cue.end !== undefined && cue.end > cue.start
}

function measure(cue: Cue, limits: Limits): Issue[] {
  const issues: Issue[] = []
  if (cue.missingSeparator) issues.push({ kind: "missingSeparator" })
  let characters = 0
  if (!cue.lines.some((line) => line.trim())) issues.push({ kind: "empty" })
  cue.lines.forEach((line, index) => {
    let value = 0
    for (const segment of line.split("\n")) {
      const count = characterCount(segment)
      characters += count
      value = Math.max(value, count)
    }
    if (value > limits.lineLength)
      issues.push({
        kind: "tooLong",
        value,
        limit: limits.lineLength,
        textLine: index + 1,
      })
  })
  if (cue.start === undefined || cue.end === undefined)
    return [{ kind: "invalidTiming" }, ...issues]
  if (cue.end <= cue.start) return [{ kind: "invalidDuration" }, ...issues]

  const duration = (cue.end - cue.start) / 1000
  const speed = characters / duration
  if (duration < limits.minDuration)
    issues.push({
      kind: "tooShortDuration",
      value: duration,
      limit: limits.minDuration,
    })
  if (duration > limits.maxDuration)
    issues.push({
      kind: "tooLongDuration",
      value: duration,
      limit: limits.maxDuration,
    })
  if (speed > limits.speed)
    issues.push({ kind: "tooFast", value: speed, limit: limits.speed })
  return issues
}

export function checkSubtitles(input: string, limits: Limits) {
  const cues = readCues(input)
  const overlaps = findOverlaps(cues.filter(hasValidTiming))
  let previousStart: number | undefined
  const issues = cues.flatMap((cue) => {
    const checks = measure(cue, limits)
    if (hasValidTiming(cue)) {
      if (previousStart !== undefined && cue.start < previousStart)
        checks.push({ kind: "order" })
      previousStart = cue.start
    }
    const related = overlaps.get(cue.number)
    if (related !== undefined) checks.push({ kind: "overlap", related })
    return checks.map((issue) => ({ cue, issue }))
  })
  return { cues: cues.length, issues }
}
