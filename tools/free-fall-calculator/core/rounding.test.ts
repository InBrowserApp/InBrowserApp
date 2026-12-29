import { expect, it } from "vitest"
import { calculate, defaults } from "./fall"

it("rounds a known speed without converting it to m/s and back", () => {
  const selected = { ...defaults, speed: "km/h" }
  const { result } = calculate("speed", "4.2345678905", selected, "earth", "en")
  expect(result?.speed).toBe("4.234567891")
})
