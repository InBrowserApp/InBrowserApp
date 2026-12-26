import { expect, it } from "vitest"
import { defaults, readFile, trim } from "./trim"

function parse(input: string) {
  return readFile(new TextEncoder().encode(input).buffer)
}
const source = `12
00:00:00,000 --> 00:01:30,000
Outside

14
00:01:29,000 --> 00:01:31,000
<i>First</i>
line two

00:01:30,500 --> 00:01:32,000
Overlap

18
00:01:55,000 --> 00:02:30,000
Last

19
00:02:00,000 --> 00:03:00,000
After`
it("keeps overlaps, clips both edges and renumbers only the remaining SRT cues", () => {
  const result = trim(
    parse(source.replaceAll("\n", "\r\n")),
    { start: "01:30", end: "120" },
    "en"
  )
  expect(result.clipped).toBe(true)
  expect(result.output!()).toBe(`1
00:00:00,000 --> 00:00:01,000
<i>First</i>
line two

2
00:00:00,500 --> 00:00:02,000
Overlap

3
00:00:25,000 --> 00:00:30,000
Last
`)
})
it("uses the video origin, even for unsorted inputs, and accepts localized time", () => {
  const doc = parse(
    "01:36,000 --> 01:37,000\nLate\n\n01:32,000 --> 01:35,000\nEarlier"
  )
  const r = trim(doc, { start: "٩٠٫٥", end: "" }, "ar")
  expect(r.preview?.map((c) => c.start)).toEqual([5500, 1500])
  expect(r.clipped).toBe(false)
  expect(trim(doc, { start: "01:30,500", end: "" }, "de").output!()).toBe(
    r.output!()
  )
})
it("preserves VTT IDs, style and settings, rebasing only in-range inline timestamps", () => {
  const vtt = `WEBVTT

STYLE
::cue { color: lime }

intro
00:03.000 --> 00:10.000 align:start
<v Amy>One <00:04.000>two <00:05.123>three <00:07.000>four`
  const r = trim(parse(vtt), { start: "4", end: "7" }, "en")
  expect(r.output!()).toBe(`WEBVTT

STYLE
::cue { color: lime }

intro
00:00:00.000 --> 00:00:03.000 align:start
<v Amy>One two <00:00:01.123>three four
`)
})
it("distinguishes invalid times, reversed endpoints and a range with no captions", () => {
  const doc = parse(source)
  for (const [start, end, error] of [
    ["-1", "", "badTime"],
    ["0", "01:61", "badTime"],
    ["1", "1", "order"],
    ["180", "", "empty"],
  ] as const) {
    expect(trim(doc, { start, end }, "en").error).toBe(error)
  }
  expect(trim(doc, defaults, "en").count).toBe(5)
})
it("keeps clock-like dialogue and aligns preview with the first and last downloaded captions", () => {
  const doc = parse(source.replace("Outside", "12:00 --> Lunch"))
  const result = trim(doc, { start: "0.5", end: "125" }, "en")
  const saved = parse(result.output!())
  expect(saved.cues[0]!.text).toContain("Lunch")
  expect(result.preview?.map((c) => [c.start, c.end])).toEqual(
    [0, 1, 3, 4].map((i) => [saved.cues[i]!.start, saved.cues[i]!.end])
  )
})
it("rejects mapped streams, missing separators, bad encoding and unsafe timestamps", () => {
  for (const [text, error] of [
    [
      "WEBVTT\nX-TIMESTAMP-MAP=MPEGTS:1,LOCAL:00:00:00.000\n\n" + source,
      "unsupported",
    ],
    [source.replace("\n\n", "\n"), "invalid"],
    ["WEBVTT\n00:01.000 --> 00:02.000\nA", "noCues"],
    ["00:00:00,000 --> 9999999999:00:00,000\nA", "timing"],
  ] as const) {
    expect(() => parse(text)).toThrow(error)
  }
  expect(() => readFile(new Uint8Array([255, 254, 0]).buffer)).toThrow(
    "encodingError"
  )
})

it("keeps dialogue in one cue when standalone VTT timestamps are removed", () => {
  const doc = parse(
    "WEBVTT\n\n00:00.000 --> 00:05.000\n<00:01.000>\nOne\n<00:02.000>\nTwo\n<00:03.500>Three"
  )
  expect(doc.cues[0]!.text).toBe("One\nTwo\nThree")
  const result = trim(doc, { start: "3", end: "4" }, "en").output!()
  expect(result).toBe(
    "WEBVTT\n\n00:00:00.000 --> 00:00:01.000\nOne\nTwo\n<00:00:00.500>Three\n"
  )
  expect(parse(result).cues).toHaveLength(1)
})

it("exports a long multiline SRT cue without spreading each line as an argument", () => {
  const source = "1\n00:00:00,000 --> 00:00:01,000\n" + "x\n".repeat(150000)
  expect(trim(parse(source), defaults, "en").output!()).toBe(source)
})
