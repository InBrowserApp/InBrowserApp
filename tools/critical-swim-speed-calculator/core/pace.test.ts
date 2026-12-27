import { test, expect } from "vitest"
import { calculate, readTime, clock } from "./pace"

test("normalizes local decimal times and requires valid stopwatch fields", () => {
  function read(minutes: string, seconds: string, lang = "en") {
    return readTime({ minutes, seconds }, lang)
  }
  expect(read(" ", "")).toBeNull()
  expect(read("6", "")).toBe(36000)
  expect(read("", "５９．９９", "ja")).toBe(5999)
  expect(read("۳", "۳", "en")).toBeNaN()
  expect(read("٣", "١٠٫٢٩", "ar")).toBe(19029)
  expect(read("999", "59,99", "fr")).toBe(5999999)
  for (const [minutes, seconds] of [
    ["0", "0"],
    ["1.5", "3"],
    ["1000", "0"],
    ["-1", ""],
    ["1", "1e1"],
    ["", "0.001"],
    ["1", "60"],
    ["1", "bad"],
    ["1", "-2"],
  ] as const)
    expect(read(minutes, seconds)).toBeNaN()
})

test("uses the slope between time trials and rounds each repeat independently", () => {
  const result = calculate(40000, 19000)!
  expect(result.pace).toBe(10500)
  expect(result.speed).toBeCloseTo(200 / 210)
  expect(result.targets.map((t) => clock(t.ticks, "en"))).toEqual([
    "0:26.25",
    "0:52.5",
    "3:30",
    "7:00",
  ])
  const half = calculate(40001, 19000)!
  expect(half.pace).toBe(10501)
  expect(half.targets.map((t) => t.ticks)).toEqual([2625, 5250, 21001, 42002])
  expect(clock(half.pace, "fr")).toBe("1:45,01")
  expect(clock(calculate(43999, 20000)!.pace, "en")).toBe("2:00")
  expect(clock(calculate(30999, 1900)!.pace, "en")).toBe("2:25.5")
  expect(clock(calculate(3, 1)!.targets[0]!.ticks, "en")).toBe("< 0:00.01")
  expect(calculate(38000, 19000)).toBeNull()
  expect(calculate(18000, 19000)).toBeNull()
})
