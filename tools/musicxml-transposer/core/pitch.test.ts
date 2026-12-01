import { expect, it } from "vitest"
import { transposePitch, transposeSignature } from "./pitch"

it("chooses six sharps or flats using the original key spelling", () => {
  expect(transposeSignature(0, 6)).toBe(6)
  expect(transposeSignature(-1, 1)).toBe(-6)
})

it("respells notes that would require a triple accidental", () => {
  expect(transposePitch({ letter: 0, octave: 4, alter: 4 }, 12, 2)).toEqual({
    letter: 2,
    octave: 5,
    alter: 0,
  })
  expect(transposePitch({ letter: 0, octave: 4, alter: 3 }, 12, 2)).toEqual({
    letter: 1,
    octave: 5,
    alter: 1,
  })
  expect(transposePitch({ letter: 0, octave: 4, alter: 3 }, 12, -2)).toEqual({
    letter: 2,
    octave: 5,
    alter: -1,
  })
})
