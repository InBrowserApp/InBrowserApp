import { parseMidi } from "midi-file"
import { expect, it, vi } from "vitest"
import { letterOffset, pianoKeys } from "./keyboard"
import { readMidiKey, writeTake, type PerformanceEvent } from "./performance"
import { PianoSession } from "./session"

it("builds an octave with repeatable natural and accidental key mappings", () => {
  const keys = pianoKeys(4)
  expect(keys).toHaveLength(13)
  expect(keys.map((key) => key.note)).toEqual(
    Array.from({ length: 13 }, (_, i) => 60 + i)
  )
  expect(keys.filter((key) => !key.black).map((key) => key.name)).toEqual([
    "C4",
    "D4",
    "E4",
    "F4",
    "G4",
    "A4",
    "B4",
    "C5",
  ])
  expect(keys.filter((key) => key.black).map((key) => key.position)).toEqual([
    1, 2, 4, 5, 6,
  ])
  expect(["a", "D", "g", "?", "Enter"].map(letterOffset)).toEqual([
    0, 4, 7, -1, -1,
  ])
  expect(pianoKeys(7).at(-1)?.note).toBe(108)
})

it("decodes note-on, note-off, zero velocity and sustain from MIDI input", () => {
  const send = (...data: number[]) => readMidiKey(Uint8Array.from(data))
  expect(send(0x92, 60, 94)).toEqual({
    type: "key",
    id: "midi:2:60",
    velocity: 94,
    note: 60,
  })
  expect(send(0x92, 60, 0)?.type).toBe("key")
  expect(send(0x82, 60, 9)).toEqual({
    type: "key",
    id: "midi:2:60",
    velocity: 0,
    note: 60,
  })
  expect(send(0xb0, 64, 127)).toEqual({ type: "pedal", down: true })
  expect(send(0xb0, 64, 63)).toEqual({ type: "pedal", down: false })
  expect(send(0xb3, 123, 0)).toEqual({ type: "allNotesOff", prefix: "midi:3:" })
  for (const bytes of [
    [],
    [0x90],
    [0x90, 60],
    [0x90, 20, 80],
    [0x90, 109, 80],
    [0xb0, 10, 127],
    [0xf8, 0, 0],
  ]) {
    expect(send(...bytes)).toBeNull()
  }
})

it("captures raw timing and exports tempo, instrument, held notes, and pedal transitions", () => {
  const heard = vi.fn<(event: PerformanceEvent) => void>()
  let time = 10
  const session = new PianoSession(heard, () => time)
  session.press("typing:A", 60, 83)
  session.press("pointer:1", 60, 75)
  session.press("typing:A", 60, 83)
  session.sustain("button", true)
  session.start("electric", 96)
  time += 0.25
  session.release("absent")
  session.release("typing:A")
  session.sustain("midi", true)
  session.sustain("button", false)
  session.press("midi:0:67", 67, 97)
  time += 0.25
  session.releaseSource("pointer:")
  time += 0.25
  expect(session.activeNotes).toEqual(new Set([67]))
  const take = session.stop()!
  expect(take).toMatchObject({ duration: 0.75, bpm: 96, sound: "electric" })
  expect(take.events).toEqual([
    { type: "pedal", time: 0, down: true },
    { type: "key", time: 0, note: 60, velocity: 75 },
    { type: "key", time: 0.25, note: 67, velocity: 97 },
    { type: "key", time: 0.5, note: 60, velocity: 0 },
    { type: "key", time: 0.75, note: 67, velocity: 0 },
    { type: "pedal", time: 0.75, down: false },
  ])
  const midi = parseMidi(writeTake(take))
  expect(midi.header).toMatchObject({
    format: 0,
    ticksPerBeat: 960,
    numTracks: 1,
  })
  expect(midi.tracks[0]).toMatchObject([
    { type: "setTempo", microsecondsPerBeat: 625000 },
    { type: "timeSignature", numerator: 4, denominator: 4 },
    { type: "programChange", programNumber: 4 },
    { type: "controller", controllerType: 64, value: 127 },
    { type: "noteOn", deltaTime: 0, noteNumber: 60, velocity: 75 },
    { type: "noteOn", deltaTime: 384, noteNumber: 67, velocity: 97 },
    { type: "noteOff", deltaTime: 384, noteNumber: 60 },
    { type: "noteOff", deltaTime: 384, noteNumber: 67 },
    { type: "controller", controllerType: 64, value: 0 },
    { type: "endOfTrack", deltaTime: 0 },
  ])
  session.sustain("midi", false)
  session.releaseSource("midi:")
  expect(heard.mock.calls.map(([event]) => event.type)).toEqual([
    "key",
    "pedal",
    "key",
    "key",
    "pedal",
    "key",
  ])
})

it("keeps a trailing rest and does not create a take without notes", () => {
  const session = new PianoSession(vi.fn())
  expect(session.stop()).toBeUndefined()
  session.start("grand", 120)
  session.sustain("button", true)
  expect(session.stop()).toBeUndefined()
  session.sustain("button", false)
  session.start("grand", 120)
  session.press("typing:A", 60, 80)
  session.release("typing:A")
  expect(session.stop()?.events.map((event) => event.type)).toEqual([
    "key",
    "key",
  ])

  const midi = parseMidi(
    writeTake({ sound: "grand", bpm: 120, duration: 1, events: [] })
  )
  expect(midi.tracks[0]?.[2]).toMatchObject({ programNumber: 0 })
  expect(midi.tracks[0]?.at(-1)).toMatchObject({ deltaTime: 1920 })
})
