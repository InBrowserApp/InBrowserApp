import { expect, it } from "vitest"
import { calculate, defaults } from "./potential"
const data = { mass: "2", energy: "-98.0665", height: "-5", gravity: "9.80665" }
it("distinguishes horizontal motion from an impossible mass", () => {
  const flat = { ...data, height: "0" }
  expect(calculate("energy", flat, defaults, "en").result?.toString()).toBe("0")
  expect(calculate("mass", flat, defaults, "en").issue).toBe("impossible")
  expect(
    calculate("mass", { ...flat, energy: "0" }, defaults, "en").issue
  ).toBe("indeterminate")
  expect(
    calculate(
      "height",
      { ...data, energy: "-0" },
      defaults,
      "en"
    ).result?.isNegative()
  ).toBe(false)
})
it("uses exact customary factors, local decimal commas and a custom field", () => {
  const selected = {
    mass: "lb",
    height: "ft",
    energy: "ft·lbf",
    gravity: "m/s²",
  }
  const drop = { ...data, gravity: "9,80665" }
  expect(calculate("energy", drop, selected, "de").result?.toString()).toBe(
    "-10"
  )
  expect(
    calculate(
      "mass",
      { ...drop, energy: "-10" },
      selected,
      "de"
    ).result?.toString()
  ).toBe("2")
  expect(
    calculate(
      "energy",
      { ...data, gravity: "32" },
      { ...defaults, gravity: "ft/s²" },
      "en"
    ).result?.toString()
  ).toBe("-97.536")
})
it("rejects invalid inputs and defers zero while editing a decimal", () => {
  expect(
    calculate("energy", { ...data, mass: "0" }, defaults, "en", "mass")
  ).toEqual({ errors: {} })
  expect(
    calculate(
      "energy",
      { ...data, mass: "9".repeat(25), gravity: "-1" },
      defaults,
      "en"
    )
  ).toEqual({ errors: { mass: "limit", gravity: "positive" } })
})

it("reads localized powers and bounds exponents before doing arithmetic", () => {
  const read = (height: string) =>
    calculate(
      "energy",
      { ...data, height, gravity: "1" },
      defaults,
      "sv",
      "height"
    )
  expect(read("−1,23×10^−7").result?.toString()).toBe("-2.46e-7")
  expect(read("１Ｅ－７").result?.toString()).toBe("2e-7")
  expect(read("1e-")).toEqual({ errors: {} })
  expect(read("1×2").errors.height).toBe("invalid")
  expect(read("1e101").errors.height).toBe("limit")
})
