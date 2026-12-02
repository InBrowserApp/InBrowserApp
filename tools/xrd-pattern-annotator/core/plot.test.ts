import { expect, test } from "vitest"

import { frame, layoutPattern, positionLabels } from "./plot"

test("keeps real angle positions and finite geometry across the full intensity scale", () => {
  const points = [
    { angle: 20, intensity: -1e308 },
    { angle: 80, intensity: 1e308 },
  ]
  const plot = layoutPattern(points)
  expect(plot.angleAt(frame.left)).toBe(20)
  expect(plot.angleAt(frame.right)).toBe(80)
  expect(plot.project(points[0]!)).toEqual({ x: frame.left, y: frame.bottom })
  expect(plot.project(points[1]!)).toEqual({ x: frame.right, y: frame.top })
  expect(plot.xTicks.map(({ value }) => value)).toEqual([20, 35, 50, 65, 80])
  expect(plot.yTicks.every(({ value }) => Number.isFinite(value))).toBe(true)
  expect(plot.path).toMatch(/^M[\d.]+ [\d.]+ L[\d.]+ [\d.]+$/)
})

test("centers a flat intensity series and keeps annotations legible when angles cluster", () => {
  const points = [20, 20.01, 20.02, 20.03, 80].map((angle) => ({
    angle,
    intensity: 10,
  }))
  const plot = layoutPattern(points)
  expect(plot.yTicks).toEqual([
    { y: (frame.bottom + frame.top) / 2, value: 10 },
  ])
  const result = positionLabels(
    points,
    [
      { index: 0, text: "first" },
      { index: 1, text: "second" },
      { index: 2, text: "非常靠近的文字标注".repeat(3) },
      { index: 3, text: "fourth" },
      { index: 4, text: "last" },
    ],
    plot
  )
  expect(result.offset).toBe(16)
  expect(new Set(result.labels.slice(0, 4).map(({ y }) => y)).size).toBe(4)
  expect(result.labels[2]?.compressed).toBe(true)
  expect(result.labels.at(-1)?.y).toBe(result.labels[0]?.y)
  expect(result.labels.every(({ y }) => y + result.offset >= 15)).toBe(true)
})
