import { expect, test } from "vitest"

import { evaluateExposure, exercises } from "./exposure"
import type { Scene, Settings } from "./exposure"

test("all three settings in the guide satisfy their meter and shooting goal", () => {
  const answers: Record<Scene, Settings> = {
    sports: { aperture: 8, shutter: 500, iso: 100 },
    portrait: { aperture: 2.8, shutter: 60, iso: 100 },
    night: { aperture: 5.6, shutter: 8, iso: 400 },
  }

  for (const scene of Object.keys(answers) as Scene[]) {
    expect(evaluateExposure(scene, answers[scene])).toMatchObject({
      meter: "matched",
      goalMet: true,
    })
  }
})

test("a stop of ISO, shutter speed, or aperture moves the meter as expected", () => {
  const base = { aperture: 8, shutter: 512, iso: 100 }
  expect(evaluateExposure("sports", base).offset).toBe(0)
  expect(evaluateExposure("sports", { ...base, iso: 200 }).offset).toBe(1)
  expect(evaluateExposure("sports", { ...base, shutter: 1024 }).offset).toBe(-1)
  expect(
    evaluateExposure("sports", {
      ...base,
      aperture: base.aperture * Math.SQRT2,
    }).offset
  ).toBeCloseTo(-1, 10)
})

test("the exposure and shooting goal are checked independently", () => {
  expect(evaluateExposure("sports", exercises.sports.initial)).toMatchObject({
    meter: "over",
    goalMet: false,
  })
  expect(
    evaluateExposure("portrait", exercises.portrait.initial)
  ).toMatchObject({ meter: "under", goalMet: false })
  expect(evaluateExposure("night", exercises.night.initial)).toMatchObject({
    meter: "matched",
    goalMet: false,
  })
})
