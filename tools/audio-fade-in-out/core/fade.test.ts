import { expect, it } from "vitest"
import { frames, validate, applyFades } from "./fade"
it("accepts native decimal input at millisecond resolution", () => {
  expect(frames("0,125", "de")).toBe(6000)
  expect(frames("٠٫٠٠١", "ar")).toBe(48)
  expect(frames("0", "en")).toBe(0)
  for (const v of ["", "1,000", "1.0001", "-1", "1e-3"])
    expect(frames(v, "en")).toBeNull()
})
it("allows touching fades but rejects overlaps and no-op settings", () => {
  expect(validate(48, 48, 96)).toEqual({ fadeIn: 48, fadeOut: 48 })
  expect(validate(48, 48, 95)).toBe("overlap")
  expect(validate(0, 0, 48)).toBe("zero")
  expect(validate(null, 48, 96)).toBe("invalid")
  expect(validate(0, null, 96)).toBe("invalid")
})
it("reaches silence at the outer samples and preserves both channels in the middle", () => {
  const a = new Float32Array(9).fill(1),
    b = new Float32Array(9).fill(-0.5)
  applyFades({ channels: [a, b], fadeIn: 3, fadeOut: 5 })
  expect(Array.from(a)).toEqual([0, 0.5, 1, 1, 1, 0.75, 0.5, 0.25, 0])
  expect(Array.from(b)).toEqual(Array.from(a, (n) => n * -0.5))
})
it("allows either edge to stay untouched", () => {
  const a = new Float32Array([1, 1, 1, 1])
  applyFades({ channels: [a], fadeIn: 0, fadeOut: 3 })
  expect(Array.from(a)).toEqual([1, 1, 0.5, 0])
  applyFades({ channels: [a], fadeIn: 2, fadeOut: 0 })
  expect(Array.from(a)).toEqual([0, 1, 0.5, 0])
})
