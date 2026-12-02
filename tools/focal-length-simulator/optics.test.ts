import { expect, test } from "vitest"

import { getFraming, referenceFocalLength, sensors } from "./optics"

test("uses the full 12 mm full-frame sample and preserves the reference aspect ratio", () => {
  const { crop, equivalent, horizontal, vertical, diagonal } = getFraming(
    sensors.fullFrame,
    referenceFocalLength
  )
  expect(crop).toEqual({ width: 1, height: 1 })
  expect(equivalent).toBe(12)
  expect(horizontal).toBeCloseTo(112.62, 2)
  expect(vertical).toBeCloseTo(90, 2)
  expect(diagonal).toBeGreaterThan(horizontal)
})

test("derives framing and equivalent focal length from the same sensor geometry", () => {
  const { crop, equivalent, diagonal } = getFraming(sensors.microFourThirds, 25)
  expect(equivalent).toBeCloseTo(50, 0)
  expect(diagonal).toBeCloseTo(
    getFraming(sensors.fullFrame, equivalent).diagonal,
    8
  )
  expect((crop.width / crop.height) * 1.5).toBeCloseTo(17.3 / 13, 8)

  const fullFrame = getFraming(sensors.fullFrame, 35)
  const apsC = getFraming(sensors.apsC, 35)
  const canonApsC = getFraming(sensors.canonApsC, 35)
  expect(canonApsC.horizontal).toBeLessThan(apsC.horizontal)
  expect(apsC.horizontal).toBeLessThan(fullFrame.horizontal)
  expect(apsC.equivalent).toBeCloseTo(53.7, 1)
})
