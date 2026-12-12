import { SubtitleError } from "@workspace/subtitles"
import { expect, test } from "vitest"
import { readCaptions, captionTrack, wrapCaption } from "./captions"

function read(text: string) {
  return readCaptions(new TextEncoder().encode(text).buffer)
}

test("shows plain text in time order with inclusive starts and exclusive ends", () => {
  const cues = read(
    "1\n00:00:01,500 --> 00:00:02,500\n<b>Hello</b> &amp; goodbye\n\n2\n00:00:02,000 --> 00:00:03,000\nBye\n\n3\n00:00:04,000 --> 00:00:05,000\nLate"
  )
  const track = captionTrack(cues, 4)
  expect(track.first).toBe(1.5)
  expect(track.count).toBe(2)
  expect(track.at(1.49).text).toBe("")
  expect(track.at(1.5).text).toBe("Hello & goodbye")
  expect(track.at(2).text).toBe("Hello & goodbye\nBye")
  expect(track.at(2.5).text).toBe("Bye")
  expect(track.at(3).text).toBe("")
  expect(track.at(5).text).toBe("")
})

test("reads WebVTT, detects an empty timeline and rejects broken timings", () => {
  const cues = read("WEBVTT\n\n00:02.000 --> 00:04.000\n字幕")
  expect(captionTrack(cues, 3).at(2.5).text).toBe("字幕")
  expect(captionTrack(cues, 2)).toMatchObject({ count: 0, first: 0 })
  expect(() => read("invalid")).toThrow(SubtitleError)
})

test("wraps whole words and breaks a long phrase at grapheme boundaries", () => {
  expect(
    wrapCaption("one two three\nfour\n你好世界朋友們！", (s) => s.length <= 7)
  ).toEqual(["one two", "three", "four", "你好世界朋友們", "！"])
  expect(wrapCaption("👍🏾a", (s) => s.length <= 4)).toEqual(["👍🏾", "a"])
  expect(wrapCaption("  \nHello    world", (s) => s.length <= 4)).toEqual([
    "Hell",
    "o",
    "worl",
    "d",
  ])
})

test("keeps exact millisecond boundaries and the next transition for held frames", () => {
  const cues = read("1\n00:00:01,001 --> 00:00:02,002\nCaption")
  const track = captionTrack(cues, 3)
  expect(track.at(0)).toEqual({ text: "", until: 1.001 })
  expect(track.at(track.first)).toEqual({ text: "Caption", until: 2.002 })
  expect(track.at(2.002)).toEqual({ text: "", until: Infinity })
  expect(captionTrack(cues, 1.001).count).toBe(0)
})
