import { parseMidi } from "midi-file"
import { describe, expect, it } from "vitest"
import {
  chordsFor,
  example,
  moveChord,
  progressionMidi,
  restoreProgression,
} from "./progression"

describe("chord progression", () => {
  it("derives the triads and Roman numerals in major and natural minor", () => {
    const major = chordsFor(0, "major")
    expect(major.map(({ name }) => name)).toEqual([
      "C",
      "Dm",
      "Em",
      "F",
      "G",
      "Am",
      "Bdim",
    ])
    expect(major.map(({ degree }) => degree)).toEqual([
      "I",
      "ii",
      "iii",
      "IV",
      "V",
      "vi",
      "vii°",
    ])
    expect(major[0]!.pitches).toEqual([48, 52, 55])
    expect(major[6]!.pitches).toEqual([59, 62, 65])
    const minor = chordsFor(9, "minor")
    expect(minor.map(({ name }) => name)).toEqual([
      "Am",
      "Bdim",
      "C",
      "Dm",
      "Em",
      "F",
      "G",
    ])
    expect(minor.map(({ degree }) => degree)).toEqual([
      "i",
      "ii°",
      "III",
      "iv",
      "v",
      "VI",
      "VII",
    ])
  })

  it("spells chromatic keys by scale degree and transposes the same progression", () => {
    expect(chordsFor(1, "major").map(({ name }) => name)).toEqual([
      "D♭",
      "E♭m",
      "Fm",
      "G♭",
      "A♭",
      "B♭m",
      "Cdim",
    ])
    expect(chordsFor(6, "major").at(-1)?.name).toBe("E♯dim")
    expect(
      example.degrees.map((degree) => chordsFor(7, "major")[degree]!.name)
    ).toEqual(["G", "D", "Em", "C"])
  })

  it("moves a chord without modifying the original sequence", () => {
    expect(moveChord(example.degrees, 3, 1)).toEqual([0, 3, 4, 5])
    expect(example.degrees).toEqual([0, 4, 5, 3])
  })

  it("exports timing, tempo and three simultaneous pitches per chord", () => {
    const song = { ...example, root: 7, degrees: [0, 4], tempo: 120, beats: 2 }
    const midi = parseMidi(progressionMidi(song))
    expect(midi.header.ticksPerBeat).toBe(480)
    const track = midi.tracks[0]!
    expect(track[0]).toMatchObject({
      type: "setTempo",
      microsecondsPerBeat: 500000,
    })
    expect(
      track
        .filter((event) => event.type === "noteOn")
        .map((event) => [event.deltaTime, event.noteNumber])
    ).toEqual([
      [0, 55],
      [0, 59],
      [0, 62],
      [0, 62],
      [0, 66],
      [0, 69],
    ])
    expect(
      track
        .filter((event) => event.type === "noteOff")
        .map((event) => event.deltaTime)
    ).toEqual([960, 0, 0, 960, 0, 0])
    expect(track.at(-1)?.type).toBe("endOfTrack")
  })

  it("restores an editable draft and discards invalid settings or degrees", () => {
    const saved = {
      ...example,
      degrees: [],
      mode: "minor",
      root: 11,
      tempo: 150,
      beats: 4,
      loop: false,
    }
    expect(restoreProgression(JSON.stringify(saved))).toEqual(saved)
    expect(restoreProgression("{")).toBeUndefined()
    for (const invalid of [
      null,
      2,
      {},
      { ...example, root: "0" },
      { ...example, root: 1.5 },
      { ...example, root: -1 },
      { ...example, root: 12 },
      { ...example, mode: "dorian" },
      { ...example, degrees: null },
      { ...example, degrees: ["1"] },
      { ...example, degrees: [1.5] },
      { ...example, degrees: [-1] },
      { ...example, degrees: [7] },
      { ...example, tempo: "90" },
      { ...example, tempo: 99.5 },
      { ...example, tempo: 29 },
      { ...example, tempo: 301 },
      { ...example, beats: 3 },
      { ...example, loop: 1 },
    ]) {
      expect(restoreProgression(JSON.stringify(invalid))).toBeUndefined()
    }
  })
})
