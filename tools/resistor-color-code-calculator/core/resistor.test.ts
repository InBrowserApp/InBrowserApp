import { expect, test } from "vitest"
import { calculate, initial, options } from "./resistor"

test("reads four bands and assumes 20% when the tolerance band is absent", () => {
  expect(calculate(4, initial, "en")).toMatchObject({
    nominal: "4.7 kΩ",
    tolerance: "±5%",
    minimum: "4.465 kΩ",
    maximum: "4.935 kΩ",
    formula: "47 × 100 Ω",
  })
  expect(calculate(3, initial, "de")).toMatchObject({
    nominal: "4,7 kΩ",
    tolerance: "±20%",
    minimum: "3,76 kΩ",
    maximum: "5,64 kΩ",
    coefficient: "",
  })
})
test("supports three significant digits and distinguishes TCR from tolerance", () => {
  const selection = {
    first: "red",
    second: "red",
    third: "blue",
    multiplier: "brown",
    tolerance: "brown",
    coefficient: "blue",
  } as const
  expect(calculate(5, selection, "en")).toMatchObject({
    nominal: "2.26 kΩ",
    coefficient: "",
  })
  expect(calculate(6, selection, "en")).toMatchObject({
    nominal: "2.26 kΩ",
    minimum: "2.2374 kΩ",
    maximum: "2.2826 kΩ",
    coefficient: "±10 ppm/K",
  })
})
test("covers the full multiplier range and small IEC 60062:2016 tolerances", () => {
  expect(options.first).not.toHaveProperty("black")
  expect(options.tolerance).toMatchObject({
    orange: 0.05,
    yellow: 0.02,
    gray: 0.01,
  })
  expect(
    calculate(
      4,
      {
        ...initial,
        first: "brown",
        second: "black",
        multiplier: "pink",
        tolerance: "gray",
      },
      "en"
    )
  ).toMatchObject({
    nominal: "0.01 Ω",
    minimum: "0.009999 Ω",
    maximum: "0.010001 Ω",
  })
  expect(
    calculate(
      5,
      {
        ...initial,
        first: "white",
        second: "white",
        third: "white",
        multiplier: "white",
        tolerance: "silver",
      },
      "en"
    )
  ).toMatchObject({
    nominal: "999 GΩ",
    minimum: "899.1 GΩ",
    maximum: "1,098.9 GΩ",
  })
  expect(calculate(3, { ...initial, multiplier: "green" }, "en").nominal).toBe(
    "4.7 MΩ"
  )
})

test("distinguishes metallic multipliers from tolerance bands", () => {
  expect(
    calculate(4, { ...initial, multiplier: "gold", tolerance: "silver" }, "en")
  ).toMatchObject({
    nominal: "4.7 Ω",
    tolerance: "±10%",
    minimum: "4.23 Ω",
    maximum: "5.17 Ω",
  })
  expect(
    calculate(4, { ...initial, multiplier: "silver", tolerance: "gold" }, "en")
  ).toMatchObject({
    nominal: "0.47 Ω",
    tolerance: "±5%",
    minimum: "0.4465 Ω",
    maximum: "0.4935 Ω",
  })
})
