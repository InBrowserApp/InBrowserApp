import { expect, it } from "vitest"
import { chaptersJson, parseChapters, showNotes } from "./chapters"

it("sorts copied timestamps and preserves titles across writing systems", () => {
  const result = parseChapters(
    [
      "- [1:02:03] Closing notes",
      "００：００：００ はじめに",
      "(٠٢:١٥) — مقدمة",
      "* 08:42: Interview / Q&A",
      "• 15:06 | 故事",
    ].join("\r\n")
  )
  expect(result.problems).toEqual([])
  expect(result.chapters).toEqual([
    { title: "はじめに", startTime: 0 },
    { title: "مقدمة", startTime: 135 },
    { title: "Interview / Q&A", startTime: 522 },
    { title: "故事", startTime: 906 },
    { title: "Closing notes", startTime: 3723 },
  ])
  expect(showNotes(result.chapters)).toBe(
    "00:00:00 はじめに\n00:02:15 مقدمة\n00:08:42 Interview / Q&A\n00:15:06 故事\n01:02:03 Closing notes"
  )
  expect(JSON.parse(chaptersJson(result.chapters))).toEqual({
    version: "1.2.0",
    chapters: result.chapters,
  })
})

it("reports source lines with invalid times, missing titles and duplicate canonical starts", () => {
  const result = parseChapters(
    [
      "",
      "00:00 Intro",
      "1:0:15 invalid minutes",
      "01:60 invalid seconds",
      "01:12",
      "01:14 -",
      "00:00:00 Alternate intro",
      "99999999999999:00:00 Out of range",
      "01:20 Break\u2028in the title",
      "01:25 Later chapter",
    ].join("\r")
  )
  expect(result.problems).toEqual([
    { line: 3, kind: "invalidTimestamp" },
    { line: 4, kind: "invalidTimestamp" },
    { line: 5, kind: "missingTitle" },
    { line: 6, kind: "missingTitle" },
    { line: 7, kind: "duplicate" },
    { line: 8, kind: "invalidTimestamp" },
    { line: 9, kind: "invalidTimestamp" },
  ])
  expect(result.chapters.map(({ title }) => title)).toEqual([
    "Intro",
    "Later chapter",
  ])
})

it("normalizes over-hour minute counts and keeps non-ASCII title punctuation", () => {
  const result = parseChapters("\u200e۷۵:۳۰\u200e – Takeaways: what’s next?")
  expect(result.problems).toEqual([])
  expect(showNotes(result.chapters)).toBe("01:15:30 Takeaways: what’s next?")
})
