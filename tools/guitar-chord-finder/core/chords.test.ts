import { describe, expect, it } from "vitest"
import {
  absoluteFret,
  chordSymbol,
  getPitches,
  getShapes,
  roots,
} from "./chords"
import type { Quality } from "./chords"

const intervals: Record<Quality, number[]> = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  "7": [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
  dim: [0, 3, 6],
  aug: [0, 4, 8],
  add9: [0, 2, 4, 7],
}

describe("standard guitar shapes", () => {
  it("shows the open C fingering and sounds the correct notes, omitting the muted string", () => {
    const chord = { root: 0, quality: "major" } as const
    const shape = getShapes(chord)[0]!
    expect(chordSymbol(chord)).toBe("C")
    expect(shape.frets).toEqual([-1, 3, 2, 0, 1, 0])
    expect(shape.fingers).toEqual([0, 3, 2, 0, 1, 0])
    expect(getPitches(shape)).toEqual([48, 52, 55, 60, 64])
  })

  it("keeps open strings at zero when a shape starts above the nut", () => {
    const shape = getShapes({ root: 10, quality: "minor" })[0]!
    expect(chordSymbol({ root: 10, quality: "minor" })).toBe("B♭m")
    expect(absoluteFret({ ...shape, baseFret: 5 }, 0)).toBe(0)
    expect(absoluteFret({ ...shape, baseFret: 5 }, 2)).toBe(6)
    expect(chordSymbol({ root: 10, quality: "maj7" })).toBe("B♭maj7")
  })

  it("includes musical fingerings for all roots and qualities", () => {
    for (const [root, symbol] of roots.entries()) {
      for (const quality of Object.keys(intervals) as Quality[]) {
        const shapes = getShapes({ root, quality })
        expect(shapes.length, `${symbol} ${quality}`).toBeGreaterThan(0)
        for (const shape of shapes) {
          const pitches = getPitches(shape)
          const tones = new Set(pitches.map((pitch) => (pitch - root) % 12))
          expect([...tones].sort((a, b) => a - b)).toEqual(intervals[quality])
          expect(shape.frets).toHaveLength(6)
          expect(shape.fingers).toHaveLength(6)
          for (const [string, fret] of shape.frets.entries()) {
            expect(fret).toBeGreaterThanOrEqual(-1)
            expect(fret).toBeLessThanOrEqual(4)
            expect(fret > 0 ? [1, 2, 3, 4] : [0]).toContain(
              shape.fingers[string]
            )
          }
          for (const [string, finger] of shape.fingers.entries()) {
            if (finger > 0 && shape.fingers.indexOf(finger) !== string) {
              expect(shape.barres).toContain(shape.frets[string])
            }
          }
          for (const barre of shape.barres) {
            const start = shape.frets.indexOf(barre)
            const end = shape.frets.lastIndexOf(barre)
            expect(start).toBeGreaterThanOrEqual(0)
            expect(end).toBeGreaterThan(start)
            expect(shape.fingers[start]).toBe(shape.fingers[end])
            expect(
              shape.frets.slice(start, end + 1).every((fret) => fret >= barre)
            ).toBe(true)
          }
        }
      }
    }
  })
})
