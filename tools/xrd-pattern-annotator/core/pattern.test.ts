import { expect, test } from "vitest"

import {
  maxBytes,
  maxPoints,
  nearestIndex,
  parsePattern,
  plotPoints,
} from "./pattern"

const simple = [
  { angle: 20, intensity: 40 },
  { angle: 21, intensity: 51 },
]

test("reads quoted CSV, headers, optional uncertainty, negatives and scientific notation", () => {
  expect(
    parsePattern(
      '\uFEFF"2theta_deg","Intensity; counts",esd\r\n21,5.1e1,2\r\n2e1,40,1'
    )
  ).toEqual({ kind: "ok", points: simple })
  expect(parsePattern("Angle,Intensity\n20,-4.5\n21,+.5")).toEqual({
    kind: "ok",
    points: [
      { angle: 20, intensity: -4.5 },
      { angle: 21, intensity: 0.5 },
    ],
  })
})

test("handles TOPAS XYE and FullProf XY metadata plus spreadsheet decimal commas", () => {
  expect(
    parsePattern(
      "/* instrument metadata\nWavelength = 0.413\n*/\n# scan\n20 40 1\n21 51 2"
    )
  ).toEqual({ kind: "ok", points: simple })
  expect(
    parsePattern(
      "XYDATA\n! comments\nINTER 0\nTEMP=300\n// scan\n20 40 1\n21 51 2"
    )
  ).toEqual({ kind: "ok", points: simple })
  expect(parsePattern("2θ\tIntensity\n20,0\t40,0\n21,0\t51,0")).toEqual({
    kind: "ok",
    points: simple,
  })
  expect(parsePattern("2-theta;Intensity\n20,0;40,0\n21,0;51,0")).toEqual({
    kind: "ok",
    points: simple,
  })
})

test("reports the original line for an invalid measurement", () => {
  expect(
    parsePattern(
      "/* metadata\ncontinued */\n\n2theta,intensity\n20,120\n21,invalid"
    )
  ).toEqual({ kind: "invalidRow", line: 6 })
  expect(parsePattern("20 120\n21")).toEqual({ kind: "invalidRow", line: 2 })
  expect(parsePattern("20,120\n,120")).toEqual({ kind: "invalidRow", line: 2 })
  expect(parsePattern("20,120\n21,120,3,4")).toEqual({
    kind: "invalidRow",
    line: 2,
  })
})

test("rejects malformed input, repeated angles only, and non-finite domains", () => {
  expect(parsePattern("")).toEqual({ kind: "invalidData" })
  expect(parsePattern("20,1\n20,2")).toEqual({ kind: "invalidData" })
  expect(parsePattern('20,1\n"21,2')).toEqual({ kind: "invalidData" })
  expect(parsePattern('20,1\n"21\n22",3')).toEqual({ kind: "invalidData" })
  expect(parsePattern("-1e308,1\n1e308,2")).toEqual({ kind: "invalidData" })
  expect(parsePattern("20,1\n21,1e800")).toEqual({
    kind: "invalidRow",
    line: 2,
  })
})

test("enforces the stated data limits with and without a header", () => {
  expect(parsePattern("x".repeat(maxBytes))).toEqual({ kind: "tooLarge" })
  expect(parsePattern("20 1\n".repeat(maxPoints + 2))).toEqual({
    kind: "tooLarge",
  })
  expect(parsePattern("20 1\n".repeat(maxPoints + 1))).toEqual({
    kind: "tooLarge",
  })
})

test("selects the nearest actual angle without changing the data", () => {
  const points = [simple[0]!, { angle: 20.1, intensity: 200 }, simple[1]!]
  expect(nearestIndex(points, 0)).toBe(0)
  expect(nearestIndex(points, 20.08)).toBe(1)
  expect(nearestIndex(points, 20.3)).toBe(1)
  expect(nearestIndex(points, 22)).toBe(2)
})

test("preserves single-sample peaks, troughs, and original order when reducing the display data", () => {
  const points = Array.from({ length: 101 }, (_, angle) => ({
    angle,
    intensity: angle === 12 ? 1000 : angle === 14 ? -40 : 10,
  }))
  const reduced = plotPoints(points, 10)
  expect(plotPoints(simple, 10)).toBe(simple)
  expect(reduced[0]).toBe(points[0])
  expect(reduced.at(-1)).toBe(points.at(-1))
  expect(reduced).toContain(points[12])
  expect(reduced).toContain(points[14])
  expect(reduced.map(({ angle }) => angle)).toEqual(
    reduced.map(({ angle }) => angle).sort((a, b) => a - b)
  )
})
