import { describe, expect, it, vi } from "vitest"
import { checkSubtitles, defaultLimits } from "./check"

describe("subtitle delivery checks", () => {
  it("finds both endpoints of nested overlaps and keeps original cue order and source lines", () => {
    const report = checkSubtitles(
      "\ufeff\r\n1\r\n00:00:05,000 --> 00:00:07,000\r\nInside\r\n\r\n2\r\n00:00:03,000 --> 00:00:09,000\r\nCover\r\n\r\n3\r\n00:00:08,000 --> 00:00:09,000\r\nAnother\r\n\r\n4\r\n00:00:09,000 --> 00:00:10,000\r\nAdjacent",
      defaultLimits
    )
    expect(report.cues).toBe(4)
    expect(
      report.issues.map(({ cue, issue }) => [cue.number, cue.line, issue])
    ).toEqual([
      [1, 3, { kind: "overlap", related: 2 }],
      [2, 7, { kind: "order" }],
      [2, 7, { kind: "overlap", related: 1 }],
      [3, 11, { kind: "overlap", related: 2 }],
    ])
  })

  it("measures visible graphemes and individual lines, with WebVTT cue settings and metadata", () => {
    const report = checkSubtitles(
      `WEBVTT editing review

NOTE notes
This line never shows.

STYLE
::cue { color: white }

REGION
id:main

STYLE
00:01.000 --> 00:02.000 line:80% region:main
<c.speaker>é &amp; 👩🏽‍💻</c><00:01.250>
<b>好呀！</b>`,
      { ...defaultLimits, speed: 7, lineLength: 4 }
    )
    expect(report.cues).toBe(1)
    expect(report.issues).toMatchObject([
      {
        cue: { line: 13, lines: ["é & 👩🏽‍💻", "好呀！"] },
        issue: { kind: "tooLong", value: 5, limit: 4, textLine: 1 },
      },
      { issue: { kind: "tooFast", value: 8, limit: 7 } },
    ])
  })

  it("retains a valid timestamp when the other is broken and continues through later cues", () => {
    const { cues, issues } = checkSubtitles(
      `1
00:03:00,000 --> nope
<i></i>
   
2
00:00:05,000 --> 00:00:04,000
Backwards

3
not a timing line
The cue has no timestamps.

4
00:00:06,000 --> 00:00:06,833
Short

5
00:00:08.000 --> 00:00:15.001
Long

6
00:00:16,000 --> 00:00:16,834
Minimum

7
00:00:17,000 --> 00:00:24,000
Maximum`,
      defaultLimits
    )
    expect(cues).toBe(7)
    expect(issues.map(({ issue }) => issue.kind)).toEqual([
      "invalidTiming",
      "empty",
      "invalidDuration",
      "invalidTiming",
      "tooShortDuration",
      "tooLongDuration",
    ])
    expect(issues[0]?.cue).toMatchObject({ start: 180000, end: undefined })
    expect(issues[4]?.issue).toEqual({
      kind: "tooShortDuration",
      value: 0.833,
      limit: 0.834,
    })
  })

  it("recognizes empty and unrelated inputs and rejects subframes, malformed arrows and unsafe clocks", () => {
    for (const source of [
      "",
      "plain text\n\nmore text",
      "WEBVTT\n\nNOTE only a note",
    ]) {
      expect(checkSubtitles(source, defaultLimits)).toEqual({
        cues: 0,
        issues: [],
      })
    }
    const report = checkSubtitles(
      `WEBVTT

00:00.12 --> 00:01.000
Short timestamp

123456789123:00:00.000 --> 00:02.000
Too many hours

00:02.000 --> 00:03.000 --> 00:04.000
Two arrows

00:04.000 --> 00:06.000
Valid`,
      defaultLimits
    )
    expect(report.cues).toBe(4)
    expect(report.issues.map(({ issue }) => issue.kind)).toEqual([
      "invalidTiming",
      "invalidTiming",
      "invalidTiming",
    ])
  })

  it("checks zero-length cues, an ID without timing, and speeds exactly on the limit", () => {
    const report = checkSubtitles(
      `1
00:00:00,000 --> 00:00:01,000
12345678901234567890

2
00:00:01,000 --> 00:00:01,000
Zero

3`,
      defaultLimits
    )
    expect(report.issues.map(({ issue }) => issue.kind)).toEqual([
      "invalidDuration",
      "invalidTiming",
      "empty",
    ])
  })
  it("recovers cues after missing blank lines and records their exact timecode locations", () => {
    const srt = checkSubtitles(
      "1\n00:00:01,000 --> 00:00:02,000\nFirst\n2\n00:00:03,000 --> 00:00:04,000\nSecond",
      defaultLimits
    )
    expect(srt.cues).toBe(2)
    expect(srt.issues).toMatchObject([
      {
        cue: { number: 2, line: 5, lines: ["Second"] },
        issue: { kind: "missingSeparator" },
      },
    ])

    const vtt = checkSubtitles(
      "WEBVTT\n00:01.000 --> 00:02.000\nFirst\n00:03.000 --> 00:04.000\nSecond",
      defaultLimits
    )
    expect(vtt.cues).toBe(2)
    expect(vtt.issues).toMatchObject([
      { cue: { number: 1, line: 2 }, issue: { kind: "missingSeparator" } },
      { cue: { number: 2, line: 4 }, issue: { kind: "missingSeparator" } },
    ])
  })

  it("keeps written line positions when a preceding line only contains markup", () => {
    const report = checkSubtitles(
      "WEBVTT\n\n00:01.000 --> 00:04.000\n<b>\nA &rlm; longer line</b>",
      { ...defaultLimits, lineLength: 12 }
    )
    expect(report.issues).toMatchObject([
      { issue: { kind: "tooLong", value: 14, textLine: 2 } },
    ])
  })
})

it("counts Unicode code points when grapheme segmentation is unavailable", async () => {
  vi.resetModules()
  vi.stubGlobal("Intl", { NumberFormat: Intl.NumberFormat })
  try {
    const { checkSubtitles } = await import("./check")
    const report = checkSubtitles("1\n00:00:00,000 --> 00:00:02,000\n😀a", {
      ...defaultLimits,
      lineLength: 1,
    })
    expect(report.issues).toMatchObject([
      { issue: { kind: "tooLong", value: 2 } },
    ])
  } finally {
    vi.unstubAllGlobals()
  }
})

it("counts inline breaks without losing the written line number", () => {
  const report = checkSubtitles(
    "1\n00:00:00,000 --> 00:00:01,000\nHi<br>Bye\nabcdef",
    { ...defaultLimits, lineLength: 4, speed: 10 }
  )
  expect(report.issues.map(({ issue }) => issue)).toEqual([
    { kind: "tooLong", textLine: 2, value: 6, limit: 4 },
    { kind: "tooFast", value: 11, limit: 10 },
  ])
})

it("recovers a cue that starts immediately after a WebVTT note", () => {
  const { cues, issues } = checkSubtitles(
    "WEBVTT\n\nNOTE source note\n00:01.000 --> 00:02.000\nHello.",
    defaultLimits
  )
  expect(cues).toBe(1)
  expect(issues).toMatchObject([
    { cue: { line: 4 }, issue: { kind: "missingSeparator" } },
  ])
})
