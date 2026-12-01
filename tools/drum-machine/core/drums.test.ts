import { parseMidi } from "midi-file"
import { expect, it } from "vitest"
import {
  drums,
  drumsAt,
  emptyPattern,
  examplePattern,
  nextCell,
  readTempo,
  stepCount,
  stepInterval,
  toggleStep,
  writeDrumMidi,
} from "./pattern"
import { drumSamples } from "./sounds"

it("starts with a backbeat, toggles one hit without changing other lanes, and can reset", () => {
  const example = examplePattern()
  expect(drumsAt(example, 0)).toEqual(["kick", "hat"])
  expect(drumsAt(example, 4)).toEqual(["snare", "hat"])
  expect(drumsAt(example, 8)).toEqual(["kick", "hat"])
  expect(drumsAt(example, 12)).toEqual(["snare", "hat"])
  const change = toggleStep(example, "clap", 15)
  expect(drumsAt(change, 15)).toEqual(["clap"])
  expect(drumsAt(example, 15)).toEqual([])
  expect(change.kick).toBe(example.kick)
  expect(drumsAt(toggleStep(change, "clap", 15), 15)).toEqual([])
  expect(
    drums.every((drum) => emptyPattern()[drum].every((step) => !step))
  ).toBe(true)
})

it("uses sixteenths of a bar and retains the last valid tempo", () => {
  expect(stepInterval(120)).toBe(0.125)
  expect(stepInterval(90) * stepCount).toBeCloseTo(8 / 3)
  for (const invalid of ["", "bad", "29", "241"])
    expect(readTempo(invalid, 115)).toBe(115)
  expect(readTempo("30", 115)).toBe(30)
  expect(readTempo("240", 115)).toBe(240)
  expect(readTempo("115.6", 115)).toBe(116)
})

it("keeps keyboard navigation within the four lanes and across the mobile split", () => {
  expect(nextCell("kick", 0, "ArrowLeft")).toEqual({ drum: "kick", step: 0 })
  expect(nextCell("snare", 7, "ArrowRight")).toEqual({ drum: "snare", step: 8 })
  expect(nextCell("hat", 15, "ArrowRight")).toEqual({ drum: "hat", step: 15 })
  expect(nextCell("kick", 2, "ArrowUp")).toEqual({ drum: "kick", step: 2 })
  expect(nextCell("clap", 2, "ArrowUp")).toEqual({ drum: "snare", step: 2 })
  expect(nextCell("clap", 3, "ArrowDown")).toEqual({ drum: "hat", step: 3 })
  expect(nextCell("hat", 3, "ArrowDown")).toEqual({ drum: "hat", step: 3 })
  expect(nextCell("hat", 7, "Home")).toEqual({ drum: "hat", step: 0 })
  expect(nextCell("snare", 7, "End")).toEqual({ drum: "snare", step: 15 })
  expect(nextCell("hat", 4, " ")).toBeNull()
})

it("exports simultaneous hits on channel 10 and keeps the exact 4/4 length", () => {
  let pattern = emptyPattern()
  for (const drum of drums)
    pattern = toggleStep(pattern, drum, drum === "clap" ? 15 : 2)
  const midi = parseMidi(writeDrumMidi(pattern, 96))
  expect(midi.header).toMatchObject({
    format: 0,
    numTracks: 1,
    ticksPerBeat: 480,
  })
  const track = midi.tracks[0]!
  expect(track[1]).toMatchObject({
    type: "setTempo",
    microsecondsPerBeat: 625000,
  })
  expect(track[2]).toMatchObject({
    type: "timeSignature",
    numerator: 4,
    denominator: 4,
  })
  let tick = 0
  const notes = track.flatMap((event) => {
    tick += event.deltaTime
    if (event.type === "noteOn" || event.type === "noteOff")
      return [[event.type, tick, event.channel, event.noteNumber]]
    return []
  })
  expect(notes).toEqual([
    ["noteOn", 240, 9, 36],
    ["noteOn", 240, 9, 38],
    ["noteOn", 240, 9, 42],
    ["noteOff", 300, 9, 36],
    ["noteOff", 300, 9, 38],
    ["noteOff", 300, 9, 42],
    ["noteOn", 1800, 9, 39],
    ["noteOff", 1860, 9, 39],
  ])
  expect(tick).toBe(1920)
  expect(
    parseMidi(writeDrumMidi(emptyPattern(), 110)).tracks[0]?.at(-1)?.deltaTime
  ).toBe(1920)
})

it("builds a deterministic, distinct waveform with clean endpoints for every sound", () => {
  const kits = drums.map((drum) => drumSamples(drum, 32000))
  expect(kits.map((samples) => samples.length)).toEqual([
    14720, 8320, 7040, 3200,
  ])
  for (const [index, samples] of kits.entries()) {
    expect(samples[0]).toBeCloseTo(0)
    expect(samples.at(-1)).toBeCloseTo(0)
    expect(
      samples.every((sample) => Number.isFinite(sample) && Math.abs(sample) < 1)
    ).toBe(true)
    expect(
      samples.slice(0, 1024).some((sample) => Math.abs(sample) > 0.05)
    ).toBe(true)
    expect(samples).toEqual(drumSamples(drums[index]!, 32000))
  }
  expect(kits[0]!.slice(0, 64)).not.toEqual(kits[1]!.slice(0, 64))
  expect(kits[2]!.slice(0, 64)).not.toEqual(kits[3]!.slice(0, 64))
})
