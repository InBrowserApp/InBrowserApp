import { expect, it } from "vitest"
import { calculate, defaults, fields } from "./fall"

it("recovers every measurement from the same two-second drop", () => {
  const drop = { height: "19.6133", time: "2", speed: "19.6133" }
  for (const k of fields)
    expect(calculate(k, drop[k], defaults, "earth", "en").result).toEqual(drop)
})
it("converts video timing and impact speed without intermediate rounding", () => {
  const selected = { height: "cm", time: "ms", speed: "km/h" }
  const drop = { height: "122.583125", time: "500", speed: "17.65197" }
  for (const k of fields)
    expect(calculate(k, drop[k], selected, "earth", "en").result).toEqual(drop)
})
it("accepts zero and decimal commas, and distinguishes missing from invalid input", () => {
  const fromTime = (text: string) =>
    calculate("time", text, defaults, "mars", "de")
  expect(fromTime("")).toEqual({})
  expect(fromTime("0").result?.height).toBe("0")
  expect(fromTime("0,5").result?.speed).toBe("1,855")
  for (const text of ["-1", "1e2", "bad"])
    expect(fromTime(text).error).toBe("invalid")
  expect(fromTime("1".repeat(49)).error).toBe("tooLong")
})
