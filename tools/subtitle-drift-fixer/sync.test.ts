import {
  clock,
  parseSrtOrVtt,
  parseTime,
  readTimedSubtitle,
  retimeSubtitle,
  serializeSrt,
} from "@workspace/subtitles"
import { expect, it } from "vitest"
import { initialPoints, makeCorrection, referenceCue } from "./sync"
import type { SyncPoints } from "./sync"

function points(s1: string, v1: string, s2: string, v2: string): SyncPoints {
  return {
    first: { subtitleTime: s1, videoTime: v1 },
    second: { subtitleTime: s2, videoTime: v2 },
  }
}

function project(anchors: SyncPoints, locale = "en") {
  const result = makeCorrection(anchors, locale)
  if ("problem" in result) throw new Error(result.problem)
  return result.project
}

it("corrects offset and drift from two exact time pairs", () => {
  const apply = project(points("00:00:10.000", "11", "1:50", "113"))
  expect(apply(10000)).toBe(11000)
  expect(apply(60000)).toBe(62000)
  expect(apply(110000)).toBe(113000)
  expect(apply(7200000)).toBe(7344800)
  const offset = project(points("10", "11", "100", "101"))
  expect(offset(60000)).toBe(61000)
  expect(project(points("0", "0", "50", "50.001"))(25000)).toBe(25001)
  expect(project(points("0", "0", "226176.040", "208956.540"))(175286431)).toBe(
    161941319
  )
})

it("accepts localized digits and reports missing, invalid, or reversed pairs", () => {
  expect(project(points("١٠", "١١", "١:٥٠", "١١٣"), "ar")(60000)).toBe(62000)
  expect(project(points("١٠", "١١.٥", "١١٠", "٠١:٥٣.٥٠٠"), "ar")(60000)).toBe(
    62500
  )
  expect(
    project(points("１０", "１１", "１：５０", "１１３"), "ja")(60000)
  ).toBe(62000)
  expect(project(points("10", "11,5", "110", "113,5"), "fr")(60000)).toBe(62500)
  expect(makeCorrection(points("10", "", "20", "30"), "en")).toEqual({
    problem: "addTimes",
  })
  for (const invalid of ["-1", "3:72", "a:10", "3:4:5:6", "1.2345"])
    expect(makeCorrection(points("10", invalid, "20", "30"), "en")).toEqual({
      problem: "invalidTimes",
    })
  for (const invalid of [
    points("20", "10", "10", "30"),
    points("10", "30", "20", "10"),
    points("10", "20", "10", "21"),
  ])
    expect(makeCorrection(invalid, "en")).toEqual({ problem: "orderError" })
})

it("prefills the earliest and latest cue starts and handles one cue", () => {
  const cues = [
    { start: 110000, end: 112000, text: "Later in the file" },
    { start: 10000, end: 12000, text: "Earlier in the file" },
  ]
  expect(initialPoints(cues)).toEqual(
    points("00:00:10.000", "", "00:01:50.000", "")
  )
  expect(initialPoints(cues.slice(0, 1))).toEqual(
    points("00:01:50.000", "", "00:01:52.000", "")
  )
  expect(referenceCue(cues, "01:50", "en")).toBe(cues[0])
  expect(referenceCue(cues, "11.5", "en")).toBe(cues[1])
  expect(referenceCue(cues, "00:01:00.000", "en")).toBeUndefined()
})

it("keeps the SRT text and settings while trimming the leading timeline", () => {
  const document = readTimedSubtitle(
    "1\r\n00:00:00,000 --> 00:00:01,000\r\nGone\r\n\r\n" +
      "2\r\n00:00:01,500 --> 00:00:03,000 X1:10 X2:50\r\n" +
      '<font color="#ffd700">Salt & pepper</font>\r\n\r\n' +
      "3\r\n00:00:04,000 --> 00:00:05,000\r\n次の字幕\r\n"
  )
  const result = retimeSubtitle(document, project(points("2", "0", "12", "10")))
  expect(result.clipped).toBe(true)
  expect(result.cues.map(({ start, end }) => [start, end])).toEqual([
    [0, 1000],
    [2000, 3000],
  ])
  expect(result.output).toContain(
    'X1:10 X2:50\n<font color="#ffd700">Salt & pepper</font>'
  )
  expect(result.output).not.toContain("Gone")
  expect(readTimedSubtitle(result.output).cues).toHaveLength(2)
  expect(retimeSubtitle(document, (time) => time - 10000).cues).toHaveLength(0)
})

it("keeps WebVTT metadata, IDs, settings, and moves inline markers", () => {
  const text = [
    "WEBVTT Plain title\nLanguage: en",
    "STYLE\n::cue { color: yellow }",
    "REGION\nid:bottom\nwidth:50%",
    "NOTE Leave 00:02.000 untouched",
    "STYLE\n00:02.000 --> 00:05.000 region:bottom align:start\n<v Ada>Hello <00:03.000>world.",
  ].join("\n\n")
  const document = readTimedSubtitle(text)
  const result = retimeSubtitle(document, (time) => 1000 + time * 2)
  expect(result.clipped).toBe(false)
  expect(result.output).toBe(
    text
      .replace("00:02.000 --> 00:05.000", "00:00:05.000 --> 00:00:11.000")
      .replace("<00:03.000>", "<00:00:07.000>") + "\n"
  )
  const clipped = retimeSubtitle(document, (time) => time - 3500)
  expect(clipped.output).toContain(
    "00:00:00.000 --> 00:00:01.500 region:bottom align:start\n<v Ada>Hello world."
  )
  expect(clipped.clipped).toBe(true)
})

it("keeps short positive cues and reports clipping before zero", () => {
  const apply = project(points("1", "0", "11", "1"))
  const positive = readTimedSubtitle(
    "1\n00:00:01,001 --> 00:00:01,002\nKeep this cue"
  )
  const result = retimeSubtitle(positive, apply)
  expect(result.clipped).toBe(false)
  expect(result.cues.map(({ start, end }) => [start, end])).toEqual([[0, 1]])

  const crossing = readTimedSubtitle(
    "1\n00:00:00,999 --> 00:00:01,500\nClip the beginning"
  )
  const clipped = retimeSubtitle(crossing, apply)
  expect(clipped.clipped).toBe(true)
  expect(clipped.cues.map(({ start, end }) => [start, end])).toEqual([[0, 50]])
})

it("rejects transport-mapped segments and out-of-range corrected times", () => {
  const text =
    "WEBVTT\nX-TIMESTAMP-MAP=MPEGTS:900000,LOCAL:00:00:00.000\n\n" +
    "00:01.000 --> 00:03.000\nHello"
  expect(() => readTimedSubtitle(text)).toThrow("unsupported")
  const document = readTimedSubtitle("1\n00:01.000 --> 00:03.000\nHello")
  expect(() =>
    retimeSubtitle(document, (time) => time * Number.MAX_SAFE_INTEGER)
  ).toThrow(RangeError)
})

it("preserves whitespace payload and empty WebVTT cues when retiming", () => {
  const document = readTimedSubtitle(
    "WEBVTT\n\n00:01.000 --> 00:03.000\nFirst\n  \nSecond\n\u00a0\nThird\n\n" +
      "00:04.000 --> 00:05.000\n"
  )
  const result = retimeSubtitle(document, (time) => time + 500)
  expect(result.output).toContain("First\n  \nSecond\n\u00a0\nThird")
  expect(
    readTimedSubtitle(result.output).cues.map(({ start, end }) => [start, end])
  ).toEqual([
    [1500, 3500],
    [4500, 5500],
  ])
  expect(parseSrtOrVtt(serializeSrt(document.cues.slice(0, 1)))[0]?.text).toBe(
    "First\nSecond\nThird"
  )
  expect(
    parseSrtOrVtt(
      "WEBVTT\n  \n00:01.000 --> 00:02.000\nFirst\n  \nsecond\n" +
        "00:03.000 --> 00:04.000\nSecond"
    ).map(({ text }) => text)
  ).toEqual(["First", "Second"])
  expect(
    parseSrtOrVtt(
      "WEBVTT\n\n00:01.000 --> 00:02.000\nFirst\n  \nNOTE comment\nMore comment\n\n" +
        "00:03.000 --> 00:04.000\nSecond"
    ).map(({ text }) => text)
  ).toEqual(["First", "Second"])
})

it("writes distinct start and end stamps near the safe millisecond boundary", () => {
  const document = readTimedSubtitle(
    "1\n00:00:00,000 --> 00:00:00,001\nOne millisecond"
  )
  const apply = project(
    points("0", "2501999792:58:56.021", "1", "2501999792:58:57.021")
  )
  const result = retimeSubtitle(document, apply)
  expect(result.output).toContain(
    "2501999792:58:56,021 --> 2501999792:58:56,022"
  )
  expect(readTimedSubtitle(result.output).cues[0]?.end).toBe(apply(0) + 1)
  for (const delta of [0, 1, 2, 997]) {
    const time = Number.MAX_SAFE_INTEGER - delta
    expect(parseTime(clock(time))).toBe(time)
  }
  expect(
    project(points("0", "9007199254740.892", "1", "9007199254740.991"))(0)
  ).toBe(9007199254740892)
})
