import { parseSrtOrVtt } from "@workspace/subtitles"
import { expect, it } from "vitest"
import { bilingualSrt, mergeSubtitles } from "./merge"

it("preserves single-language parts around a bilingual interval", () => {
  const top = [{ start: 2000, end: 6000, text: "See you there." }]
  const bottom = [{ start: 4000, end: 8000, text: "到时见。" }]
  expect(mergeSubtitles(top, bottom)).toEqual([
    { start: 2000, end: 4000, top: "See you there.", bottom: "" },
    { start: 4000, end: 6000, top: "See you there.", bottom: "到时见。" },
    { start: 6000, end: 8000, top: "", bottom: "到时见。" },
  ])
})

it("splits a long cue across independent shorter cues and their gap", () => {
  const top = [{ start: 2000, end: 6000, text: "Long" }]
  const bottom = [
    { start: 5000, end: 6200, text: "Two" },
    { start: 4000, end: 4500, text: "One" },
  ]
  expect(mergeSubtitles(top, bottom)).toEqual([
    { start: 2000, end: 4000, top: "Long", bottom: "" },
    { start: 4000, end: 4500, top: "Long", bottom: "One" },
    { start: 4500, end: 5000, top: "Long", bottom: "" },
    { start: 5000, end: 6000, top: "Long", bottom: "Two" },
    { start: 6000, end: 6200, top: "", bottom: "Two" },
  ])
})

it("coalesces unchanged adjacent text and leaves real timeline gaps", () => {
  const top = [
    { start: 1000, end: 2000, text: "Same" },
    { start: 0, end: 1000, text: "Same" },
  ]
  const bottom = [{ start: 3000, end: 4500, text: "Later" }]
  expect(mergeSubtitles(top, bottom)).toEqual([
    { start: 0, end: 2000, top: "Same", bottom: "" },
    { start: 3000, end: 4500, top: "", bottom: "Later" },
  ])
})

it("keeps concurrently active text from one track in its source order", () => {
  const top = [
    { start: 1000, end: 2000, text: "First listed" },
    { start: 0, end: 3000, text: "Second listed" },
  ]
  const bottom = [{ start: 1000, end: 2000, text: "Another language" }]
  const overlap = mergeSubtitles(top, bottom)[1]
  expect(overlap).toEqual({
    start: 1000,
    end: 2000,
    top: "First listed\nSecond listed",
    bottom: "Another language",
  })
})

it("writes a readable SRT with multiline SRT and WebVTT in either order", () => {
  const srt = parseSrtOrVtt(
    "1\r\n00:00:02,000 --> 00:00:06,000\r\n<i>Train &amp; bus</i><br><br>Go now.\r\n"
  )
  const webvtt = parseSrtOrVtt(
    "WEBVTT\n\nNOTE Example\n\ntranslation\n00:04.000 --> 00:08.000 align:start\n<v Guide><b>سافر الآن.</b>\n"
  )
  const exported = bilingualSrt(mergeSubtitles(webvtt, srt))
  expect(exported).toContain("<i>Train & bus</i>")
  expect(parseSrtOrVtt(exported)).toEqual([
    { start: 2000, end: 4000, text: "<i>Train &amp; bus</i>\nGo now." },
    {
      start: 4000,
      end: 6000,
      text: "<b>سافر الآن.</b>\n<i>Train &amp; bus</i>\nGo now.",
    },
    { start: 6000, end: 8000, text: "<b>سافر الآن.</b>" },
  ])
})

it("writes ordinary punctuation literally for players that skip entity decoding", () => {
  const input = parseSrtOrVtt(
    '1\n00:00:01,000 --> 00:00:02,000\n"Salt & pepper" &amp;lt; &lt;tag&gt;\n'
  )
  const output = bilingualSrt(mergeSubtitles(input, []))
  expect(output).toContain('"Salt & pepper" &amp;lt; &lt;tag&gt;')
  expect(parseSrtOrVtt(output)).toEqual(input)
})

it("keeps WebVTT cue identifiers distinct from metadata and decodes direction marks", () => {
  const vtt = [
    "WEBVTT",
    "STYLE\n::cue { color: yellow }",
    "REGION\nid:bottom",
    "WEBVTT-opening\n00:01.000 --> 00:02.000\nOpening",
    "STYLE\n00:02.000 --> 00:03.000\n<i>&rlm;يمين &lrm;Left</i>",
    "REGION\n00:03.000 --> 00:04.000\nChannel",
    "WEBVTT\n00:04.000 --> 00:05.000\nClosing",
  ].join("\n\n")
  const cues = parseSrtOrVtt(vtt)
  expect(cues.map(({ text }) => text)).toEqual([
    "Opening",
    "<i>\u200fيمين \u200eLeft</i>",
    "Channel",
    "Closing",
  ])
  expect(parseSrtOrVtt(bilingualSrt(mergeSubtitles(cues, [])))).toEqual(cues)
})
