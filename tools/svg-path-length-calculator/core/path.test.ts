import { expect, test, vi } from "vitest"
import { fit, validate } from "./path"

test("accepts compact numbers, repeated groups, smooth curves and close commands", () => {
  for (const path of [
    "M0 0H3V4Z",
    " m.5-.3 1.5.8\nz M0,0L1e+2,2E-1",
    "M0 0q1 2 3 4t5 6c0 1 2 3 4 5s1 2 3 4",
    "M0 0A5 5 0 0110 0 5 5 0 0 1 0 0z",
    "M0 0Zl1 2",
  ])
    expect(validate(path)).toBeUndefined()
})
test("rejects incomplete syntax rather than measuring a prefix", () => {
  for (const path of [
    "L1 2",
    "Make",
    "M0",
    "M0 0H3H5.",
    "M0 0H3L1.e2 3",
    "M0,0 L1,2 Q",
    "M0 0l1.2e- 4",
    "M0 0Z1 2",
    "M0 0,",
    "M0,,0",
    "M0 0,L1 2",
    "M0 0 A1 1 0 2 0 5 5",
    "M0 0X4 5",
    "<path d='M0 0'/>",
  ])
    expect(validate(path)).toBe("invalid")
})
test("bounds input size and magnitude", () => {
  expect(validate(" \n")).toBe("empty")
  expect(validate("M0 0" + " ".repeat(50000))).toBe("limit")
  expect(validate("M-1e7 0")).toBeUndefined()
  expect(validate("M0 0L1e500 1")).toBe("limit")
})
test("gives horizontal and vertical paths a positive viewBox", () => {
  expect(fit({ x: -10, y: 0, width: 100, height: 0 }).viewBox).toBe(
    "-19 -9 118 18"
  )
  expect(fit({ x: 4, y: 6, width: 0, height: 100 }).viewBox).toBe(
    "-5 -3 18 118"
  )
})

test("checks native support without rejecting multiline paths", () => {
  const supports = vi.fn(
    (_property: string, value: string) =>
      value === 'path("M0 0")' || value === 'path("M0 0 H3")'
  )
  vi.stubGlobal("CSS", { supports })
  try {
    expect(validate("M0 0\nH3")).toBeUndefined()
    expect(validate("M0 0H3H" + "0".repeat(48) + "1H7")).toBe("invalid")
  } finally {
    vi.unstubAllGlobals()
  }
})
