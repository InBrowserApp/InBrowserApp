import { expect, test } from "vitest"
import {
  cameraDistance,
  frameRate,
  frameTime,
  orbitPosition,
  verticalFov,
} from "./orbit"

test("keeps the bounding sphere in frame in landscape, square and portrait", () => {
  const halfVertical = (verticalFov / 2) * (Math.PI / 180)
  for (const aspect of [16 / 9, 1, 9 / 16]) {
    const halfHorizontal = Math.atan(Math.tan(halfVertical) * aspect)
    const distance = cameraDistance(aspect)
    expect(Math.asin(1 / distance)).toBeLessThan(halfVertical)
    expect(Math.asin(1 / distance)).toBeLessThan(halfHorizontal)
  }
})

test("orbits at constant elevation and distance, returning to the first angle", () => {
  const first = orbitPosition(0, 25, 4)
  const opposite = orbitPosition(0.5, 25, 4)
  const last = orbitPosition(1, 25, 4)
  expect(Math.hypot(...first)).toBeCloseTo(4)
  expect(opposite[0]).toBeCloseTo(-first[0])
  expect(opposite[1]).toBeCloseTo(first[1])
  expect(opposite[2]).toBeCloseTo(-first[2])
  last.forEach((coordinate, index) =>
    expect(coordinate).toBeCloseTo(first[index]!)
  )
})

test("emits exact video timing without repeating the opening frame", () => {
  const seconds = 6
  const count = seconds * frameRate
  expect(frameTime(0, seconds)).toEqual({ timestamp: 0, turn: 0 })
  expect(frameTime(count / 2, seconds)).toEqual({ timestamp: 3, turn: 0.5 })
  const last = frameTime(count - 1, seconds)
  expect(last.turn).toBeLessThan(1)
  expect(last.timestamp + 1 / frameRate).toBeCloseTo(seconds)
})
