import { describe, expect, it } from "vitest"
import { transposeProgression } from "./transpose"

describe("capo chord conversion", () => {
  it("converts shapes to sounding chords, including slash bass", () => {
    expect(transposeProgression("G D/F# Em C", 2, "sharps")).toEqual({
      output: "A E/G# F#m D",
      invalid: null,
    })
  })

  it("works backward from the sounding chords", () => {
    expect(transposeProgression("A E/G# F#m D", -2, "sharps")).toEqual({
      output: "G D/F# Em C",
      invalid: null,
    })
  })

  it("preserves layout, suffixes and extensions while respelling notes", () => {
    expect(
      transposeProgression("B♭maj7(#11) | G6/9\n F#sus4/A#, Eadd9", 3, "flats")
    ).toEqual({
      output: "Dbmaj7(#11) | Bb6/9\n Asus4/Db, Gadd9",
      invalid: null,
    })
  })

  it("handles lowercase notes, double accidentals and wraparound", () => {
    expect(transposeProgression("b##/C♭♭", -1, "sharps")).toEqual({
      output: "C/A",
      invalid: null,
    })
  })

  it("keeps commas inside extensions and recognizes full-width separators", () => {
    expect(
      transposeProgression("|: C7(b9, #11)/E、G，D/F# | N.C. % :|", 2, "sharps")
    ).toEqual({
      output: "|: D7(b9, #11)/F#、A，E/G# | N.C. % :|",
      invalid: null,
    })
    expect(transposeProgression("A C7(b9", 2, "sharps").invalid).toBe("(")
  })

  it("keeps original spelling when the capo is off", () => {
    expect(transposeProgression("B♭, F##m7/C♭", 0, "sharps")).toEqual({
      output: "B♭, F##m7/C♭",
      invalid: null,
    })
  })

  it("flags the first bad symbol and retains both invalid tokens", () => {
    expect(transposeProgression("G J7 badword\n", 2, "sharps")).toEqual({
      output: "A J7 badword\n",
      invalid: "J7",
    })
    expect(transposeProgression("G/Bad", 2, "sharps").invalid).toBe("G/Bad")
  })

  it("leaves an empty or separator-only input alone", () => {
    expect(transposeProgression(" | \n", 2, "sharps")).toEqual({
      output: " | \n",
      invalid: null,
    })
  })
})
