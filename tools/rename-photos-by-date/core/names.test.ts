import { expect, test } from "vitest"
import { capture, names } from "./names"
const captured = capture("2024:02:29 12:34:56")
test("validates full camera wall times without normalizing impossible dates", () => {
  expect(captured).toEqual({ stamp: "2024-02-29_12-34-56" })
  expect(capture("2025:03:09 02:30:00")).toEqual({
    stamp: "2025-03-09_02-30-00",
  })
  for (const value of [
    null,
    "0000:00:00 00:00:00",
    "2023:02:29 14:00:00",
    "2024:01:01 25:01:02",
    "2025:03:05",
  ]) {
    expect(capture(value)).toEqual({ error: "missing" })
  }
})
test("resolves burst names, literal suffix collisions and filesystem equivalents", () => {
  const files = ["é.JPG", "e\u0301.jpg", "é_002.jpg", "photo.png"].map(
    (name) => new File([], name)
  )
  const stamps = files.map(() => captured)
  expect(names(files, stamps, true, false).map((row) => row.path)).toEqual([
    "20240229_123456.JPG",
    "20240229_123456_002.jpg",
    "20240229_123456_003.jpg",
    "20240229_123456.png",
  ])
  const paths = names(files, stamps, false, true).map((r) => r.path!)
  expect(paths[2]).toBe("2024-02-29_12-34-56_é_002_002.jpg")
  expect(new Set(paths.map((p) => p.normalize().toLowerCase())).size).toBe(4)
})
test("keeps paths flat and short enough for extraction", () => {
  const files = Array.from(
    { length: 300 },
    () => new File([], "../\u202e:a\\b*?" + "山".repeat(120) + ".jpg")
  )
  const paths = names(
    files,
    files.map(() => captured),
    false,
    true
  ).map((row) => row.path!)
  expect(new Set(paths).size).toBe(300)
  expect(paths.at(-1)).toMatch(/_300\.jpg$/)
  expect(paths[0]).not.toMatch(/[/:\\*?\u202e]/)
  expect(new TextEncoder().encode(paths[299]).length).toBeLessThan(255)
})
