import type { Cue } from "./model"

export function cueTimeline(cues: readonly Cue[]) {
  const events = cues
    .flatMap((cue, index) => [
      { time: cue.start, index, start: true },
      { time: cue.end, index, start: false },
    ])
    .sort((a, b) => a.time - b.time)
  const active = new Map<number, string>()
  const entries: { time: number; text: string }[] = []
  for (let index = 0; index < events.length; index++) {
    const event = events[index]!
    if (event.start) active.set(event.index, cues[event.index]!.text)
    else active.delete(event.index)
    if (events[index + 1]?.time === event.time) continue
    entries.push({
      time: event.time,
      text: [...active.entries()]
        .sort((a, b) => a[0] - b[0])
        .map((entry) => entry[1])
        .join("\n"),
    })
  }
  return entries
}
