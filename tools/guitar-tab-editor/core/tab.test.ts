import { describe, expect, it } from "vitest"
import { emptyBar, exampleTab, restoreTab, setFret, tabText } from "./tab"

describe("guitar tab", () => {
  it("starts with two bars of playable notes", () => {
    const tab = exampleTab()
    expect(tab.bars).toHaveLength(2)
    expect(tab.bars[0]![0]).toEqual([null, null, null, null, null, 0])
    expect(tab.bars[1]![0]![5]).toBe(3)
  })

  it("edits a fret without changing earlier edits or the other bar", () => {
    const tab = exampleTab()
    const edited = setFret(tab, 0, 0, 0, 12)
    expect(edited.bars[0]![0]![0]).toBe(12)
    expect(edited.bars[0]![0]![5]).toBe(0)
    expect(edited.bars[1]).toBe(tab.bars[1])
    expect(tab.bars[0]![0]![0]).toBeNull()
    expect(setFret(edited, 0, 0, 0, 12)).toBe(edited)
    expect(setFret(edited, 0, 0, 0, null)).toEqual(tab)
  })

  it("exports aligned text, keeping open strings and two-digit frets", () => {
    const tab = setFret(
      { ...exampleTab(), bars: [emptyBar()], tuning: "dropD" },
      0,
      0,
      0,
      12
    )
    const chord = setFret(tab, 0, 0, 5, 0)
    const lines = tabText(chord).trimEnd().split("\n")
    expect(lines).toEqual([
      "96 BPM · 4/4",
      "",
      "e|12----------------------|",
      "B|------------------------|",
      "G|------------------------|",
      "D|------------------------|",
      "A|------------------------|",
      "D|0-----------------------|",
    ])
  })

  it("restores a draft with its exact tempo, tuning and chord voicings", () => {
    const tab = setFret(
      { ...exampleTab(), tempo: 145, tuning: "dropD" },
      1,
      3,
      1,
      24
    )
    expect(restoreTab(JSON.stringify(tab))).toEqual(tab)
  })

  it("ignores malformed drafts and out-of-range settings", () => {
    const tab = exampleTab()
    expect(restoreTab("{")).toBeUndefined()
    for (const draft of [
      null,
      3,
      {},
      { ...tab, tuning: "other" },
      { ...tab, tempo: "96" },
      { ...tab, tempo: 29 },
      { ...tab, tempo: 301 },
      { ...tab, tempo: 96.5 },
      { ...tab, bars: null },
      { ...tab, bars: [] },
      { ...tab, bars: [2] },
      { ...tab, bars: [[[]]] },
    ]) {
      expect(restoreTab(JSON.stringify(draft))).toBeUndefined()
    }

    for (const value of [
      2,
      [null],
      ["1", null, null, null, null, null],
      [0.5, null, null, null, null, null],
      [-1, null, null, null, null, null],
      [25, null, null, null, null, null],
    ]) {
      const bar = emptyBar()
      const damaged = [value, ...bar.slice(1)]
      expect(
        restoreTab(JSON.stringify({ ...tab, bars: [damaged] }))
      ).toBeUndefined()
    }
  })
})
