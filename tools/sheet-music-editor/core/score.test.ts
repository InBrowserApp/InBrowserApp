import { parseOnly } from "abcjs"
import { describe, expect, it } from "vitest"
import {
  exampleScore,
  pitchLabel,
  restoreScore,
  writeAbc,
  type Score,
} from "./score"

describe("sheet music", () => {
  it("writes measures, clef and tempo in editable ABC notation", () => {
    const { source, eventOffsets } = writeAbc(exampleScore)
    expect(source).toBe(
      "X:1\nT:\nM:4/4\nL:1/16\nQ:1/4=96\nI:propagate-accidentals octave\nK:C clef=treble\nC4 D4 E8 | G4 E4 D4 C4 |]\n"
    )
    const [parsed] = parseOnly(source)
    const notes = parsed!.lines
      .flatMap((line) => line.staff ?? [])
      .flatMap((staff) => staff.voices?.flat() ?? [])
      .filter((item) => item?.el_type === "note")
    expect(
      notes.map(
        (item) =>
          eventOffsets.get(item.startChar) ??
          eventOffsets.get(item.startChar + 1)
      )
    ).toEqual([0, 1, 2, 3, 4, 5, 6])
    expect(parsed!.warnings).toBeUndefined()
  })

  it("splits long events at bar lines and ties only sounding notes", () => {
    const score: Score = {
      tempo: 105,
      clef: "bass",
      notes: [
        { pitch: 49, length: "sixteenth" },
        { pitch: 49, length: "sixteenth" },
        { pitch: 48, length: "sixteenth" },
        { pitch: 72, length: "whole" },
        { pitch: null, length: "whole" },
      ],
    }
    const { source, eventOffsets } = writeAbc(score, 1)
    expect(source).toContain(
      "Q:1/4=105\nI:propagate-accidentals octave\nK:C clef=bass\n"
    )
    expect(source.split("clef=bass\n")[1]).toBe(
      "^C, C, =C, c12- c- |\nc3 z12 z |\nz3 |]\n"
    )
    expect([...eventOffsets.values()]).toEqual([0, 1, 2, 3, 3, 3, 4, 4, 4])
    expect(parseOnly(source)[0]!.warnings).toBeUndefined()
    expect(pitchLabel(49)).toBe("C♯3")
  })

  it("preserves a new sharp attack after a tied continuation", () => {
    const score: Score = {
      tempo: 96,
      clef: "treble",
      notes: [
        { pitch: 60, length: "sixteenth" },
        { pitch: 61, length: "whole" },
        { pitch: 61, length: "whole" },
        { pitch: 60, length: "sixteenth" },
      ],
    }
    const tune = parseOnly(writeAbc(score).source)[0]!
    const pitches = tune
      .setUpAudio({})
      .tracks.flat()
      .filter((event) => event.cmd === "note")
      .map((event) => event.pitch)
    expect(pitches).toEqual([60, 61, 61, 60])
  })

  it("draws an empty staff without an editable event", () => {
    const { source, eventOffsets } = writeAbc({ ...exampleScore, notes: [] })
    expect(source).toContain("x16 |]")
    expect(eventOffsets.size).toBe(0)
  })

  it("restores valid drafts and rejects invalid score fields or notes", () => {
    const draft = {
      ...exampleScore,
      notes: [
        { pitch: null, length: "eighth" },
        { pitch: 83, length: "half" },
      ],
    }
    expect(restoreScore(JSON.stringify(draft))).toEqual(draft)
    expect(restoreScore("invalid json")).toBeUndefined()
    for (const invalid of [
      null,
      2,
      {},
      { ...draft, clef: "alto" },
      { ...draft, tempo: "96" },
      { ...draft, tempo: 120.5 },
      { ...draft, tempo: 29 },
      { ...draft, tempo: 301 },
      { ...draft, notes: null },
      ...[
        null,
        1,
        {},
        { pitch: 60, length: "toString" },
        { pitch: "60", length: "half" },
        { pitch: 63.5, length: "half" },
        { pitch: 47, length: "half" },
        { pitch: 84, length: "half" },
      ].map((note) => ({ ...draft, notes: [note] })),
    ]) {
      expect(restoreScore(JSON.stringify(invalid))).toBeUndefined()
    }
  })
})
