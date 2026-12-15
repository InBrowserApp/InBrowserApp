import { expect, test } from "vitest"
import {
  clock,
  readDuration,
  playbackTime,
  readSpeed,
  timestamp,
} from "./playback"

test.each([
  ["1:30:00", "1.5", "1:00:00"],
  ["90:00", "0,75", "2:00:00"],
  [" 45:30 ", "1", "0:45:30"],
  ["８：００：００", "１．２５", "6:24:00"],
  ["\u2066٢٥:٣٠:٠٠\u2069", "٠٫٥", "51:00:00"],
  ["०:०१:३४", "२.३५", "0:00:40"],
  ["๐:๐๑", ".8", "0:00:01"],
  ["0:01", "2", "0:00:01"],
  ["0:01", "3", "0:00:00"],
  ["46:43", "2.8015992003998001", "0:16:40"],
  ["8:00:00", "1.9479860664885522", "4:06:24"],
  ["1:57", "1.04", "0:01:53"],
])("plays %s at %s× in %s", (time, speed, expected) => {
  const duration = readDuration(timestamp(time)!).duration!
  expect(clock(playbackTime(duration, readSpeed(speed)!)!)).toBe(expected)
})

test("allows totals in individual fields and rejects invalid durations", () => {
  const fields = { hours: "", minutes: "90", seconds: "60" }
  expect(readDuration(fields).duration).toBe(5460)
  for (const minutes of ["-1", "2.5", "1:30:60", "12345678912345678"]) {
    expect(readDuration({ ...fields, minutes }).duration).toBeNull()
  }
  for (const value of ["90", "1:60", "0:60:00", "4:", "1:02:03:04"]) {
    expect(timestamp(value)).toBeNull()
  }
})

test("rejects invalid rates and unrepresentable playback times", () => {
  for (const speed of ["0", "-1", "", "1,2.3", "Infinity"])
    expect(readSpeed(speed)).toBeNull()
  expect(playbackTime(3600, readSpeed("0.00000000000001")!)).toBeNull()
})
