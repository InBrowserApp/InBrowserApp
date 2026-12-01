import { expect, test } from "vitest"
import { measure } from "@workspace/ui/lib/planar-measurement"
import { calibrate } from "./calibrate"
import type { Point } from "@workspace/ui/lib/planar-measurement"

const rectangle: Point[] = [
  [100, 50],
  [420, 50],
  [420, 290],
  [100, 290],
]

test("calibrates a 4 m reference and measures the room in several units", () => {
  const reference = rectangle.slice(0, 2)
  const metric = calibrate(reference, 4, 1000)
  expect(metric).toEqual({
    from: [100, 50],
    to: [420, 50],
    millimetersPerPixel: 12.5,
  })
  const room = measure("area", rectangle, metric!.millimetersPerPixel / 1000)
  expect(room?.area).toBeCloseTo(12)
  expect(room?.perimeter).toBeCloseTo(14)
  const imperial = calibrate(reference, 4000 / 304.8, 304.8)
  expect(imperial!.millimetersPerPixel).toBeCloseTo(12.5)
})

test("a scale requires two distinct points and a positive finite length", () => {
  expect(calibrate(rectangle.slice(0, 1), 4, 1000)).toBeUndefined()
  expect(
    calibrate(
      [
        [0, 0],
        [0, 0],
      ],
      4,
      1000
    )
  ).toBeUndefined()
  expect(calibrate(rectangle.slice(0, 2), -4, 1000)).toBeUndefined()
})
