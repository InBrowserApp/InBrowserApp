/*! @license Chord voicings from chords-db 0.5.1
MIT License

Copyright (c) 2016 David Rubert

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
import voicings from "../data/voicings.json"

export const roots = [
  "C",
  "C♯ / D♭",
  "D",
  "E♭ / D♯",
  "E",
  "F",
  "F♯ / G♭",
  "G",
  "A♭ / G♯",
  "A",
  "B♭ / A♯",
  "B",
]

const rootSymbols = roots.map((root) => root.split(" / ")[0]!)
export const tuning = [40, 45, 50, 55, 59, 64]
export const stringNames = ["E", "A", "D", "G", "B", "E"]

export const qualities = [
  "major",
  "minor",
  "7",
  "maj7",
  "m7",
  "sus2",
  "sus4",
  "dim",
  "aug",
  "add9",
] as const

export type Quality = (typeof qualities)[number]
export type Chord = { root: number; quality: Quality }
export type Shape = (typeof voicings)[number]["major"][number]

export const commonChords: Chord[] = [
  { root: 0, quality: "major" },
  { root: 7, quality: "major" },
  { root: 2, quality: "major" },
  { root: 9, quality: "minor" },
  { root: 4, quality: "minor" },
  { root: 5, quality: "major" },
  { root: 4, quality: "7" },
]

export function chordSymbol({ root, quality }: Chord) {
  const suffix = { major: "", minor: "m" } as const
  return (
    rootSymbols[root] +
    (quality === "major" || quality === "minor" ? suffix[quality] : quality)
  )
}

export function getShapes({ root, quality }: Chord): Shape[] {
  return voicings[root]![quality]
}

export function absoluteFret(shape: Shape, fret: number) {
  return fret > 0 ? shape.baseFret + fret - 1 : fret
}

export function getPitches(shape: Shape) {
  return shape.frets.flatMap((fret, string) =>
    fret < 0 ? [] : [tuning[string]! + absoluteFret(shape, fret)]
  )
}
