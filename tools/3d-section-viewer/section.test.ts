import { Plane, Vector3 } from "three"
import { expect, test } from "vitest"
import { initialAxis, moveSection } from "./section"

const size = new Vector3(16, 30, 40)

test("chooses the model's vertical axis and falls back for flat geometry", () => {
  expect(initialAxis(size, false)).toBe("y")
  expect(initialAxis(size, true)).toBe("z")
  expect(initialAxis(new Vector3(0, 20, 0), true)).toBe("y")
  expect(initialAxis(new Vector3(), false)).toBe("y")
})

test("moves the plane through centered model extents and keeps the selected side", () => {
  const plane = new Plane()
  moveSection(plane, size, "z", 25, false)
  expect(plane.normal.toArray()).toEqual([0, 0, -1])
  expect(plane.distanceToPoint(new Vector3(0, 0, -10))).toBe(0)
  expect(plane.distanceToPoint(new Vector3(0, 0, -12))).toBeGreaterThan(0)
  expect(plane.distanceToPoint(new Vector3(0, 0, -8))).toBeLessThan(0)

  moveSection(plane, size, "z", 25, true)
  expect(plane.normal.toArray()).toEqual([0, 0, 1])
  expect(plane.distanceToPoint(new Vector3(0, 0, -10))).toBe(0)
  expect(plane.distanceToPoint(new Vector3(0, 0, -8))).toBeGreaterThan(0)
  expect(plane.distanceToPoint(new Vector3(0, 0, -12))).toBeLessThan(0)

  moveSection(plane, size, "x", 100, false)
  expect(plane.normal.toArray()).toEqual([-1, 0, 0])
  expect(plane.distanceToPoint(new Vector3(8, 0, 0))).toBe(0)
  moveSection(plane, size, "y", 0, false)
  expect(plane.normal.toArray()).toEqual([0, -1, 0])
  expect(plane.distanceToPoint(new Vector3(0, -15, 0))).toBe(0)
})
