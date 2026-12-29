import { expect, it } from "vitest"
import { calculate, defaults, fields } from "./fall"

it("recovers every measurement from the same two-second drop", () => {
  const drop = { height: "19.6133", time: "2", speed: "19.6133" }
  for (const k of fields)
    expect(calculate(k, drop[k], defaults, "earth", "en").result).toEqual(drop)
})
it("accepts zero and decimal commas, and distinguishes missing from invalid input", () => {
  const fromTime = (text: string) =>
    calculate("time", text, defaults, "mars", "de")
  expect(fromTime("")).toEqual({})
  expect(fromTime("0").result?.height).toBe("0")
  expect(fromTime("0,5").result?.speed).toBe("1,855")
  for (const text of ["-1", "1e2", "bad"])
    expect(fromTime(text).error).toBe("invalid")
})
it("converts video timing and impact speed without intermediate rounding", () => {
  const selected = { height: "cm", time: "ms", speed: "km/h" }
  const drop = { height: "122.583125", time: "500", speed: "17.65197" }
  for (const k of fields)
    expect(calculate(k, drop[k], selected, "earth", "en").result).toEqual(drop)
})

it("keeps a tiny nonzero height when timing in milliseconds", () => {
  const units = { ...defaults, time: "ms" }
  expect(calculate("time", "0.001", units, "earth", "en").result).toEqual({
    time: "0.001",
    height: "0.000000000004903325",
    speed: "0.00000980665",
  })
})

it("accepts the last permitted digit without overflowing the square", () => {
  const time = "1" + "0".repeat(47)
  const { result } = calculate("time", time, defaults, "earth", "en")
  expect(result?.height).toBe("4903325" + "0".repeat(88))
  expect(result?.speed).toBe("980665" + "0".repeat(42))
  expect(calculate("time", time + "0", defaults, "earth", "en").error).toBe(
    "tooLong"
  )
})

it("rounds a known speed without converting it to m/s and back", () => {
  const selected = { ...defaults, speed: "km/h" }
  const { result } = calculate("speed", "4.2345678905", selected, "earth", "en")
  expect(result?.speed).toBe("4.234567891")
})

it("rounds impact speed directly at a lunar drop midpoint", () => {
  // sqrt(2gh) = 9.2345678235 exactly. Rounding time first loses the tie.
  const { result } = calculate(
    "height",
    "26.32013669346343430625",
    defaults,
    "moon",
    "en"
  )
  expect(result?.speed).toBe("9.234567824")
})
