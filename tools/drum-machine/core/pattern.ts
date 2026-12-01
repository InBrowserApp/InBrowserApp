import { writeMidi, type MidiEvent } from "midi-file"

export const drums = ["kick", "snare", "clap", "hat"] as const
export type Drum = (typeof drums)[number]
export type Pattern = Record<Drum, readonly boolean[]>

export const stepCount = 16
export const defaultTempo = 110
export const minTempo = 30
export const maxTempo = 240

const midiNote: Record<Drum, number> = {
  kick: 36,
  snare: 38,
  clap: 39,
  hat: 42,
}
const ticksPerBeat = 480
const ticksPerStep = ticksPerBeat / 4

function steps(...enabled: number[]) {
  return Array.from({ length: stepCount }, (_, i) => enabled.includes(i + 1))
}

export function examplePattern(): Pattern {
  return {
    kick: steps(1, 9),
    snare: steps(5, 13),
    clap: steps(),
    hat: steps(1, 3, 5, 7, 9, 11, 13, 15),
  }
}

export function emptyPattern(): Pattern {
  return { kick: steps(), snare: steps(), clap: steps(), hat: steps() }
}

export function toggleStep(
  pattern: Pattern,
  drum: Drum,
  step: number
): Pattern {
  const row = pattern[drum].slice()
  row[step] = !row[step]
  return { ...pattern, [drum]: row }
}

export function drumsAt(pattern: Pattern, step: number) {
  return drums.filter((drum) => pattern[drum][step])
}

export function stepInterval(tempo: number) {
  return 60 / tempo / 4
}

export function readTempo(value: string, previous: number) {
  const parsed = Number(value)
  return parsed >= minTempo && parsed <= maxTempo
    ? Math.round(parsed)
    : previous
}

export function nextCell(drum: Drum, step: number, key: string) {
  const lane = drums.indexOf(drum)
  switch (key) {
    case "ArrowLeft":
      return { drum, step: Math.max(0, step - 1) }
    case "ArrowRight":
      return { drum, step: Math.min(stepCount - 1, step + 1) }
    case "ArrowUp":
      return { drum: drums[Math.max(0, lane - 1)]!, step }
    case "ArrowDown":
      return { drum: drums[Math.min(drums.length - 1, lane + 1)]!, step }
    case "Home":
      return { drum, step: 0 }
    case "End":
      return { drum, step: stepCount - 1 }
    default:
      return null
  }
}

export function writeDrumMidi(pattern: Pattern, tempo: number) {
  const track: MidiEvent[] = [
    { type: "trackName", deltaTime: 0, text: "Drums", meta: true },
    {
      type: "setTempo",
      deltaTime: 0,
      microsecondsPerBeat: Math.round(60_000_000 / tempo),
      meta: true,
    },
    {
      type: "timeSignature",
      deltaTime: 0,
      numerator: 4,
      denominator: 4,
      metronome: 24,
      thirtyseconds: 8,
      meta: true,
    },
  ]
  let previousTick = 0
  for (let step = 0; step < stepCount; step++) {
    const sounds = drumsAt(pattern, step)
    const start = step * ticksPerStep
    const end = start + ticksPerStep / 2
    for (const drum of sounds) {
      track.push({
        type: "noteOn",
        channel: 9,
        noteNumber: midiNote[drum],
        velocity: 100,
        deltaTime: start - previousTick,
      })
      previousTick = start
    }
    for (const drum of sounds) {
      track.push({
        type: "noteOff",
        channel: 9,
        noteNumber: midiNote[drum],
        velocity: 0,
        deltaTime: end - previousTick,
      })
      previousTick = end
    }
  }
  track.push({
    type: "endOfTrack",
    deltaTime: stepCount * ticksPerStep - previousTick,
    meta: true,
  })
  return Uint8Array.from(
    writeMidi({
      header: { format: 0, ticksPerBeat, numTracks: 1 },
      tracks: [track],
    })
  )
}
