import {
  drums,
  drumsAt,
  midiNote,
  stepCount,
  type Drum,
  type Pattern,
} from "./pattern"

const notation: Record<Drum, { note: string; head: string }> = {
  kick: { note: "F", head: "" },
  snare: { note: "c", head: "" },
  clap: { note: "d", head: " triangle" },
  hat: { note: "g", head: " x" },
}
const stepsPerBeat = 4
const map = drums.map(
  (drum) =>
    `%%percmap ${notation[drum].note} ${midiNote[drum]}${notation[drum].head}`
)

export function writeDrumAbc(
  pattern: Pattern,
  tempo: number,
  info?: { title: string; legend: string }
) {
  const beats: string[] = []
  for (let beat = 0; beat < stepCount; beat += stepsPerBeat) {
    const events: { offset: number; symbol: string }[] = []
    for (let offset = 0; offset < stepsPerBeat; offset++) {
      const hits = drumsAt(pattern, beat + offset).map(
        (drum) => notation[drum].note
      )
      if (hits.length > 0) {
        events.push({
          offset,
          symbol: hits.length === 1 ? hits[0]! : `[${hits.join("")}]`,
        })
      } else if (offset === 0) {
        events.push({ offset, symbol: "z" })
      }
    }
    beats.push(
      events
        .map(({ offset, symbol }, index) => {
          const duration = (events[index + 1]?.offset ?? stepsPerBeat) - offset
          return duration === 1 ? symbol : `${symbol}${duration}`
        })
        .join("")
    )
  }
  const lines = [
    "X:1",
    `T:${info?.title ?? ""}`,
    "M:4/4",
    "L:1/16",
    `Q:1/4=${tempo}`,
    ...map,
    ...(info ? ["%%textfont * 10"] : []),
    "K:C clef=perc",
    `${beats.join(" ")} |]`,
  ]
  if (info) lines.push(`%%text ${info.legend}`)
  return lines.join("\n") + "\n"
}
