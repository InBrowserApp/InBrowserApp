import { expect, it } from "vitest"
import {
  findOverlap,
  maxOverlap,
  profile,
  stitchRegions,
  STRIP_WIDTH,
} from "./stitch"

const noTrim = { top: 0, bottom: 0 }
function strip(
  start: number,
  height: number,
  kind: "content" | "blank" | "repeat" = "content",
  shift = 0
) {
  const pixels = new Uint8ClampedArray(STRIP_WIDTH * height * 4)
  for (let y = 0; y < height; y++) {
    const row = kind === "repeat" ? (start + y) % 31 : start + y
    for (let x = 0; x < STRIP_WIDTH; x++) {
      const color =
        kind === "blank"
          ? 200
          : 50 + ((row * 47 + x * 19 + ((row * (x + 13)) % 97)) % 120)
      const offset = (y * STRIP_WIDTH + x) * 4
      pixels.set([color + shift, color + shift, color + shift, 255], offset)
    }
  }
  return profile(height, pixels)
}

it("finds the shared rows with exact and slightly changed colors", () => {
  expect(findOverlap(strip(10, 240), strip(170, 240), noTrim, true)).toBe(80)
  expect(
    findOverlap(strip(10, 240), strip(170, 240, "content", 2), noTrim)
  ).toBe(80)
})

it("keeps near-identical rows when a small detail in a repeated card changes", () => {
  const first = strip(10, 240)
  const second = strip(170, 240)
  for (let row = 20; row < 26; row++) {
    for (const column of [6, 7, 8]) {
      const offset = (row * STRIP_WIDTH + column) * 4
      second.pixels.set([255, 255, 255, 255], offset)
    }
  }
  expect(findOverlap(first, second, noTrim, true)).toBeNull()
  expect(findOverlap(first, second, noTrim)).toBeNull()
})

it("compares the cropped bodies when the outer bars stay fixed", () => {
  const trim = { top: 20, bottom: 12 }
  expect(findOverlap(strip(10, 240), strip(150, 240), trim)).toBe(68)
  expect(maxOverlap({ height: 240 }, { height: 200 }, trim)).toBe(168)
})

it("does not automatically remove rows when detail is missing or repeated", () => {
  expect(findOverlap(strip(0, 20), strip(4, 20), noTrim)).toBeNull()
  expect(
    findOverlap(strip(0, 160, "blank"), strip(20, 160, "blank"), noTrim)
  ).toBeNull()
  expect(
    findOverlap(strip(0, 210, "repeat"), strip(110, 210, "repeat"), noTrim)
  ).toBeNull()
  expect(findOverlap(strip(0, 180), strip(800, 180), noTrim)).toBeNull()
  expect(
    findOverlap(strip(0, 180), strip(92, 180, "content", 4), noTrim)
  ).toBeNull()
})

it("keeps the first top bar and last bottom bar and removes overlaps once", () => {
  expect(
    stitchRegions(
      [{ height: 240 }, { height: 240 }, { height: 240 }],
      [68, 80],
      { top: 20, bottom: 12 }
    )
  ).toEqual([
    { top: 0, height: 228 },
    { top: 88, height: 140 },
    { top: 100, height: 140 },
  ])
})
