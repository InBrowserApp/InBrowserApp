import { writeMidi } from "midi-file"
import type { MidiEvent } from "midi-file"

function part(label: string, channel: number, noteNumber: number): MidiEvent[] {
  return [
    { type: "trackName", deltaTime: 0, text: label },
    { type: "noteOn", deltaTime: 0, channel, noteNumber, velocity: 78 },
    { type: "noteOff", deltaTime: 480, channel, noteNumber, velocity: 0 },
    { type: "endOfTrack", deltaTime: 0 },
  ]
}

function file(name: string, tracks: MidiEvent[][]) {
  const bytes = Uint8Array.from(
    writeMidi({
      header: { format: 1, numTracks: tracks.length, ticksPerBeat: 480 },
      tracks,
    })
  )
  return new File([bytes], name, { type: "audio/midi" })
}

export function splitExample() {
  return file("Two-part example.mid", [
    part("Melody", 0, 64),
    part("Bass", 1, 48),
  ])
}

export function mergeExamples() {
  return [
    file("Opening.mid", [part("Opening", 0, 60)]),
    file("Ending.mid", [part("Ending", 0, 67)]),
  ]
}
