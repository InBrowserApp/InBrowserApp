import { describe, expect, test } from "vitest"
import {
  FRAME_RATES,
  frameCountPerDay,
  framesToTimecode,
  parseFrameCount,
  timecodeToFrames,
} from "./timecode"

const rate = (id: string) => FRAME_RATES.find((option) => option.id === id)!

describe("SMPTE timecode conversion", () => {
  test.each([
    ["29.97-df", 1799, "00:00:59;29"],
    ["29.97-df", 1800, "00:01:00;02"],
    ["29.97-df", 17981, "00:09:59;29"],
    ["29.97-df", 17982, "00:10:00;00"],
    ["29.97-df", 107892, "01:00:00;00"],
    ["29.97-df", 2589407, "23:59:59;29"],
    ["29.97-ndf", 1800, "00:01:00:00"],
    ["29.97-ndf", 107892, "00:59:56:12"],
    ["59.94-df", 3599, "00:00:59;59"],
    ["59.94-df", 3600, "00:01:00;04"],
    ["59.94-df", 35964, "00:10:00;00"],
    ["59.94-df", 5178815, "23:59:59;59"],
    ["23.976", 86400, "01:00:00:00"],
    ["25", 1500, "00:01:00:00"],
    ["60", 3600, "00:01:00:00"],
  ])("%s maps frame %i to %s in both directions", (id, frames, timecode) => {
    expect(framesToTimecode(frames, rate(id))).toBe(timecode)
    expect(timecodeToFrames(timecode, rate(id))).toEqual({ frames })
  })

  test.each(FRAME_RATES)("bounds a single timecode day at $id", (rate) => {
    const lastFrame = frameCountPerDay(rate) - 1
    expect(parseFrameCount("0", rate)).toBe(0)
    expect(timecodeToFrames(framesToTimecode(0, rate), rate)).toEqual({
      frames: 0,
    })
    expect(parseFrameCount(String(lastFrame), rate)).toBe(lastFrame)
    expect(timecodeToFrames(framesToTimecode(lastFrame, rate), rate)).toEqual({
      frames: lastFrame,
    })
    expect(parseFrameCount(String(lastFrame + 1), rate)).toBeNull()
  })

  test.each([
    ["29.97-df", "00:01:00;00", "00:01:00;02"],
    ["29.97-df", "01:29:00;01", "01:29:00;02"],
    ["59.94-df", "00:01:00;03", "00:01:00;04"],
  ])("reports the next valid label at %s for %s", (id, input, next) => {
    expect(timecodeToFrames(input, rate(id))).toEqual({
      error: "skippedTimecode",
      next,
    })
  })

  test("accepts compact and pasted timecode, with explicit counting mode", () => {
    expect(
      timecodeToFrames(" ００：０１：００；０２ ", rate("29.97-df"))
    ).toEqual({
      frames: 1800,
    })
    expect(timecodeToFrames("٠٠٠١٠٠٠٢", rate("29.97-df"))).toEqual({
      frames: 1800,
    })
    expect(timecodeToFrames("00:01:00;02", rate("29.97-ndf"))).toEqual({
      error: "wrongSeparator",
    })
    expect(timecodeToFrames("01:00:00:00", rate("29.97-df"))).toEqual({
      error: "wrongSeparator",
    })
  })

  test.each([
    "",
    "1:2:3:4",
    "24:00:00:00",
    "00:60:00:00",
    "00:00:60:00",
    "00:00:00:24",
  ])("rejects invalid timecode %j at 24 fps", (input) => {
    expect(timecodeToFrames(input, rate("24"))).toEqual({
      error: "invalidTimecode",
    })
  })

  test("accepts whole frame counts with common grouping separators", () => {
    for (const input of ["1800", "1,800", "1\u202f800", "١٬٨٠٠", "۱٬۸۰۰"]) {
      expect(parseFrameCount(input, rate("29.97-df"))).toBe(1800)
    }
    for (const input of [
      "",
      "-1",
      "1.5",
      "1e3",
      "12,34",
      "9999999999999999999",
    ]) {
      expect(parseFrameCount(input, rate("29.97-df"))).toBeNull()
    }
  })
})
