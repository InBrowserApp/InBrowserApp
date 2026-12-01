import { writeMidi, type MidiEvent } from "midi-file"

export type Sound = "grand" | "electric"

type KeyEvent = {
  type: "key"
  time: number
  note: number
  velocity: number
}
type PedalEvent = { type: "pedal"; time: number; down: boolean }
export type PerformanceEvent = KeyEvent | PedalEvent

export type Take = {
  sound: Sound
  bpm: number
  duration: number
  events: PerformanceEvent[]
}

const ticksPerBeat = 960

export function writeTake(take: Take) {
  const microsecondsPerBeat = Math.round(60_000_000 / take.bpm)
  const ticksPerSecond = (ticksPerBeat * 1_000_000) / microsecondsPerBeat
  const track: MidiEvent[] = [
    { type: "setTempo", microsecondsPerBeat, deltaTime: 0, meta: true },
    {
      type: "timeSignature",
      numerator: 4,
      denominator: 4,
      metronome: 24,
      thirtyseconds: 8,
      deltaTime: 0,
      meta: true,
    },
    {
      type: "programChange",
      programNumber: take.sound === "grand" ? 0 : 4,
      channel: 0,
      deltaTime: 0,
    },
  ]

  let previousTick = 0
  for (const event of take.events) {
    const tick = Math.round(event.time * ticksPerSecond)
    const deltaTime = tick - previousTick
    previousTick = tick
    if (event.type === "pedal") {
      track.push({
        type: "controller",
        controllerType: 64,
        value: event.down ? 127 : 0,
        channel: 0,
        deltaTime,
      })
    } else {
      track.push({
        type: event.velocity > 0 ? "noteOn" : "noteOff",
        noteNumber: event.note,
        velocity: event.velocity,
        channel: 0,
        deltaTime,
      })
    }
  }
  track.push({
    type: "endOfTrack",
    deltaTime: Math.round(take.duration * ticksPerSecond) - previousTick,
    meta: true,
  })
  return Uint8Array.from(
    writeMidi({
      header: { format: 0, numTracks: 1, ticksPerBeat },
      tracks: [track],
    })
  )
}

export function readMidiKey(data: Uint8Array) {
  const [status, note, velocity] = data
  if (status === undefined || note === undefined || velocity === undefined)
    return null
  const kind = status & 0xf0
  if (kind === 0x90 || kind === 0x80) {
    if (note < 21 || note > 108) return null
    return {
      type: "key" as const,
      note,
      velocity: kind === 0x90 ? velocity : 0,
      id: `midi:${status & 0x0f}:${note}`,
    }
  }
  if (kind === 0xb0 && note === 64)
    return { type: "pedal" as const, down: velocity >= 64 }
  if (kind === 0xb0 && note === 123)
    return { type: "allNotesOff" as const, prefix: `midi:${status & 0x0f}:` }
  return null
}
