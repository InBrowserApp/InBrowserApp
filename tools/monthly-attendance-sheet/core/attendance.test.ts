import { it, expect } from "vitest"
import { roster, sessions } from "./attendance"
it("preserves repeated names, skips blank lines and reports the actual source line", () => {
  expect(roster("")).toEqual({ names: [], pages: 1 })
  expect(roster(" Sam\r\n\nSam\rJo ")).toEqual({
    names: ["Sam", "Sam", "Jo"],
    pages: 1,
  })
  expect(roster("Sam\n\n" + "𠀀".repeat(33))).toEqual({
    error: "longName",
    line: 3,
  })
  expect(roster("A\n".repeat(150)).pages).toBe(10)
  expect(roster("A\n".repeat(151)).error).toBe("tooMany")
})
it("selects Tuesdays and Thursdays across leap and non-leap centuries", () => {
  const days = [false, true, false, true, false, false, false]
  expect(sessions(2024, 1, days, "en").dates.map((d) => d.day)).toEqual([
    "1",
    "6",
    "8",
    "13",
    "15",
    "20",
    "22",
    "27",
    "29",
  ])
  expect(
    sessions(
      1900,
      1,
      days.map(() => true),
      "en"
    ).dates
  ).toHaveLength(28)
  expect(
    sessions(
      2000,
      1,
      days.map(() => true),
      "en"
    ).dates
  ).toHaveLength(29)
})
