import { expect, test } from "vitest"
import { addPoint, measure } from "@workspace/ui/lib/planar-measurement"
import { snapPoint } from "./measure"
import type { Point } from "@workspace/ui/lib/planar-measurement"

test("measures two picked points in the selected unit", () => {
  expect(measure("distance", [[0, 0]], 1)).toBeUndefined()
  expect(
    measure(
      "distance",
      [
        [0, 0],
        [3, 4],
      ],
      25.4
    )
  ).toEqual({ distance: 127 })
})

test("measures a closed outline in model space, including large origins", () => {
  const origin = 1_000_000_000
  const points: Point[] = [
    [origin, origin],
    [origin, origin + 3],
    [origin + 4, origin + 3],
    [origin + 4, origin],
  ]
  expect(measure("area", points.slice(0, 2), 1)).toBeUndefined()
  expect(measure("area", points, 2)).toEqual({ area: 48, perimeter: 28 })
  expect(measure("area", [...points].reverse(), 0.5)).toEqual({
    area: 3,
    perimeter: 7,
  })
})

test("snaps to the closest vertex within the pointer radius", () => {
  const vertices = new Float64Array([10, 4, 6, 4, 5, 4, 20, -5])
  expect(snapPoint([4, 4], vertices, 5)).toEqual([5, 4])
  expect(snapPoint([0, 0], vertices, 4)).toEqual([0, 0])
})

test("restarts completed distances and appends polygon vertices", () => {
  const points: Point[] = [
    [0, 0],
    [3, 4],
  ]
  const next: Point = [5, 2]
  expect(addPoint("distance", points, next)).toEqual([next])
  expect(addPoint("distance", points.slice(0, 1), next)).toEqual([[0, 0], next])
  expect(addPoint("area", points, next)).toEqual([...points, next])
})
