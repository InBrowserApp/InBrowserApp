import { expect, test } from "vitest"
import { capture, caption, defaults, filename } from "./stamp"

test("preserves the camera's local date across DST gaps and leap days", () => {
  const clock = capture("2024:03:10 02:30:12")
  expect(clock).toEqual({ date: "2024-03-10", time: "02:30" })
  expect(caption(clock, defaults)).toBe("2024-03-10")
  expect(
    caption(clock, { ...defaults, showTime: true, format: "DD/MM/YYYY" })
  ).toBe("10/03/2024 02:30")
  expect(
    caption(capture("2024:02:29 00:00:00"), {
      ...defaults,
      format: "MM/DD/YYYY",
    })
  ).toBe("02/29/2024")
})
test("leaves unknown or impossible dates blank instead of guessing", () => {
  for (const raw of [
    undefined,
    "2023:02:29 12:00:00",
    "0000:01:01 00:00:00",
    "2024:13:01 01:01:01",
    "2024:06:15 24:00:00",
    "2024:06:15 17:00:71",
  ]) {
    expect(caption(capture(raw), defaults)).toBe("")
  }
  expect(
    caption({ date: "2020-01-01", time: "" }, { ...defaults, showTime: true })
  ).toBe("")
})
test("keeps repeated names distinct and removes path separators from ZIP entries", () => {
  expect(filename("trip.jpg", true)).toBe("trip-dated.jpg")
  expect(filename("../trip.png", false, 0)).toBe("01-_trip-dated.png")
  expect(filename(".webp", false, 1)).toBe("02-photo-dated.png")
})
test("reserves room for a suffix and index on long UTF-8 filenames", () => {
  const output = filename("旅".repeat(82) + ".jpg", true, 19)
  expect(new TextEncoder().encode(output).length).toBeLessThanOrEqual(244)
  expect(output).toMatch(/^20-旅+-dated\.jpg$/)
})
