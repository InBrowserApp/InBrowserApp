import { describe, expect, it } from "vitest"
import { formatDuration, sumDurations } from "./time"

describe("adding durations", () => {
  it.each([
    ["١:٠٠ + ۲:۳۰ - १५m", "3:15:00"],
    ["1:45 + 0:35 - 0:10", "2:10:00"],
    ["18:45\r\n\r\n +8:30", "27:15:00"],
    ["  1h 30m 45s\n-30m", "1:00:45"],
    ["- 90s + 1m", "-0:00:30"],
    ["90m + 90s + 90h", "91:31:30"],
    ["0:01:30 - 1m30s", "0:00:00"],
    ["０：５９：５９＋１s − 30m", "0:30:00"],
    ["-20:30:45 - 4H", "-24:30:45"],
    ["0:0:1 + 59 S", "0:01:00"],
  ])("calculates %s", (source, expected) => {
    const result = sumDurations(source)
    expect(result.status).toBe("valid")
    if (result.status === "valid")
      expect(formatDuration(result.seconds)).toBe(expected)
  })
  it("distinguishes empty input and zero", () => {
    expect(sumDurations(" \n  \n")).toEqual({ status: "empty" })
    expect(sumDurations("0s")).toEqual({ status: "valid", seconds: 0 })
  })
  it.each([
    "1:60",
    "1:00:60",
    "15",
    "0.5h",
    "1:30 +",
    "10m--5s",
    "1h2h",
    "5s 3m",
    "12:",
    "3min",
    "9007199254740991s+1s",
    "-9007199254740991s + 9007199254740993s",
  ])("preserves the line number for %s", (bad) => {
    expect(sumDurations("0s\n\n" + bad + "\n2:00")).toEqual({
      status: "invalid",
      line: 3,
    })
  })
})
