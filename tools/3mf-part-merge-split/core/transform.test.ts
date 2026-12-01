import { expect, test } from "vitest"
import { coordinate, placementMatrix, writeMatrix } from "./transform"

test("normalizes the translation and retains rotation and scale", () => {
  const root = placementMatrix("0 1 0 -1 0 0 0 0 2 1 2 3", 25.4)
  expect(writeMatrix(root)).toBe(
    "0 1 0 -1 0 0 0 0 2 25.4 50.8 76.19999999999999"
  )
  const child = placementMatrix("1 0 0 0 1 0 0 0 1 1 0 0", 1)
  const result = child.premultiply(root)
  expect(result.elements[12]).toBe(25.4)
  expect(result.elements[13]).toBe(51.8)
  expect(writeMatrix(placementMatrix(null, 25.4))).toBe(
    "1 0 0 0 1 0 0 0 1 0 0 0"
  )
})

test("requires finite numeric coordinates and 12-number transforms", () => {
  expect(coordinate("1.5", 2)).toBe(3)
  expect(() => coordinate(null)).toThrow("Invalid 3MF coordinate")
  expect(() => coordinate(" ")).toThrow("Invalid 3MF coordinate")
  expect(() => coordinate("Infinity")).toThrow("Invalid 3MF coordinate")
  expect(() => placementMatrix("1 0", 1)).toThrow("Invalid 3MF transform")
})
