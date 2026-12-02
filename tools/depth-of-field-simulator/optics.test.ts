import { expect, test } from "vitest"

import { blurDiameter, measureDepth, sensors } from "./optics"
import type { LensSettings } from "./optics"

const portrait: LensSettings = {
  aperture: 2.8,
  focalLength: 50,
  focusDistance: 4,
  format: "fullFrame",
}

test("matches the worked aperture example and permissible blur at both limits", () => {
  const wider = measureDepth(portrait)
  const stoppedDown = measureDepth({ ...portrait, aperture: 11 })

  expect(wider.near).toBeCloseTo(3.53, 2)
  expect(wider.far).toBeCloseTo(4.61, 2)
  expect(stoppedDown.near).toBeCloseTo(2.63, 2)
  expect(stoppedDown.far).toBeCloseTo(8.36, 2)
  expect(stoppedDown.total).toBeGreaterThan(wider.total)
  expect(blurDiameter(portrait, portrait.focusDistance)).toBe(0)
  for (const limit of [wider.near, wider.far]) {
    expect(blurDiameter(portrait, limit)).toBeCloseTo(
      sensors.fullFrame.circleOfConfusion,
      9
    )
  }
})

test("reaches infinity and half the hyperfocal distance at the correct boundary", () => {
  const { hyperfocal } = measureDepth(portrait)
  const atHyperfocal = measureDepth({ ...portrait, focusDistance: hyperfocal })

  expect(atHyperfocal.near).toBeCloseTo(hyperfocal / 2, 9)
  expect(atHyperfocal.far).toBe(Infinity)
  expect(atHyperfocal.total).toBe(Infinity)
  expect(
    Number.isFinite(
      measureDepth({ ...portrait, focusDistance: hyperfocal - 0.01 }).far
    )
  ).toBe(true)
})

test("using a smaller acceptable blur circle narrows the estimated range", () => {
  const fullFrame = measureDepth(portrait)
  const smaller = measureDepth({ ...portrait, format: "microFourThirds" })
  expect(smaller.near).toBeGreaterThan(fullFrame.near)
  expect(smaller.far).toBeLessThan(fullFrame.far)
  expect(smaller.hyperfocal).toBeGreaterThan(fullFrame.hyperfocal)
})
