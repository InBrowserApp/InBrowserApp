import { expect, it } from "vitest"
import { calculate, read } from "./arc"

it("reconstructs the radius of a measured arch", () => {
  expect(calculate(800, 100)).toMatchObject({ radius: 850, diameter: 1700 })
})

it("gives a semicircle when the rise is half the span", () => {
  const result = calculate(10, 5)!
  expect(result.angle).toBeCloseTo(180)
  expect(result.length).toBeCloseTo(5 * Math.PI)
  expect(result.area).toBeCloseTo(12.5 * Math.PI)
})

it("partitions the circumference and disk into complementary arcs", () => {
  const minor = calculate(8, 2)!
  const major = calculate(8, 8)!
  expect(minor.radius).toBe(5)
  expect(major.radius).toBe(5)
  expect(minor.angle + major.angle).toBeCloseTo(360, 10)
  expect(minor.length + major.length).toBeCloseTo(10 * Math.PI, 10)
  expect(minor.area + major.area).toBeCloseTo(25 * Math.PI, 10)
})

it("preserves the area of a very shallow arc", () => {
  const result = calculate(3000, 0.000001)!
  expect(result.area).toBeCloseTo(0.002, 14)
  expect(result.length).toBeCloseTo(3000, 10)
})

it("rejects invalid dimensions and arithmetic overflow", () => {
  expect(calculate(0, 1)).toBeNull()
  expect(calculate(1, -1)).toBeNull()
  expect(calculate(1e200, 1)).toBeNull()
})

it("reads localized decimals without guessing grouped numbers", () => {
  expect(read("１，５", "de")).toBe(1.5)
  expect(read("1,200", "en")).toBeNaN()
  expect(read(" ", "en")).toBeNull()
})

it("avoids overflowing squared dimensions when the area is representable", () => {
  for (const width of [1, 2]) {
    const height = width === 1 ? 1 : 0.001
    const small = calculate(width, height)!
    const large = calculate(width * 1e154, height * 1e154)!
    expect(large.area / 1e308).toBeCloseTo(small.area, 12)
  }
})
