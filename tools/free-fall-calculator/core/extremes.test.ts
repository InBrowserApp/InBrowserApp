import { expect, it } from "vitest"
import { calculate, defaults } from "./fall"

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
