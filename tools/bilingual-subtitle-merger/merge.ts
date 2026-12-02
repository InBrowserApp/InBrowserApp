import { cueTimeline, serializeSrt } from "@workspace/subtitles"
import type { Cue } from "@workspace/subtitles"

type BilingualCue = {
  start: number
  end: number
  top: string
  bottom: string
}

export function mergeSubtitles(top: readonly Cue[], bottom: readonly Cue[]) {
  const events = [
    ...cueTimeline(top).map((entry) => ({ ...entry, side: "top" as const })),
    ...cueTimeline(bottom).map((entry) => ({
      ...entry,
      side: "bottom" as const,
    })),
  ].sort((a, b) => a.time - b.time)

  const active = { top: "", bottom: "" }
  const result: BilingualCue[] = []
  let start = events[0]?.time ?? 0
  for (const { time, side, text } of events) {
    if (time > start && (active.top || active.bottom)) {
      const previous = result.at(-1)
      if (
        previous?.end === start &&
        previous.top === active.top &&
        previous.bottom === active.bottom
      ) {
        previous.end = time
      } else {
        result.push({ start, end: time, ...active })
      }
    }
    active[side] = text
    start = time
  }
  return result
}

export function bilingualSrt(cues: readonly BilingualCue[]) {
  return serializeSrt(
    cues.map(({ start, end, top, bottom }) => ({
      start,
      end,
      text: [top, bottom]
        .filter(Boolean)
        .join("\n")
        .replace(/&quot;/g, '"')
        // Many SRT players display plain ampersands literally.
        .replace(/&amp;(?!#(?:\d+|x[0-9a-f]+);|[a-z][a-z\d]*;)/gi, "&"),
    }))
  )
}
