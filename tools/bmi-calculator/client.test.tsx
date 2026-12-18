import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { blank, example } from "@workspace/body-measurements"
import { calculate } from "./core/bmi"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("compares exact values at the four adult BMI ranges", () => {
  for (const [weight, value, category] of [
    ["73.99999999999999999999", "< 18.5", "under"],
    ["74", "18.5", "healthy"],
    ["99.999", "< 25", "healthy"],
    ["100", "25", "over"],
    ["119.999", "< 30", "over"],
    ["120", "30", "obesity"],
    ["120.02", "30.01", "obesity"],
  ]) {
    expect(
      calculate({ ...blank, height: "200", weight: weight! }, "en").result
    ).toEqual({ value, category })
  }
})
test("normalizes feet, fractional inches, pounds and localized decimal inputs", () => {
  const us = calculate(
    {
      ...blank,
      heightUnit: "ft",
      height: "5",
      inches: "8.5",
      weightUnit: "lb",
      weight: "150",
    },
    "en"
  )
  expect(us.showHeight("cm").height).toBe("173.99")
  expect(us.showWeight("kg")).toBe("68.038856")
  expect(us.result?.value).toBe("22.48")
  expect(
    calculate({ ...example, height: "１，７", heightUnit: "m" }, "de").result
      ?.value
  ).toBe("22,49")
  expect(
    calculate({ ...example, height: "1.7", heightUnit: "m" }, "de").result
      ?.value
  ).toBe("22,49")
  for (const height of ["50", "300"])
    expect(calculate({ ...example, height }, "en").result).toBeDefined()
  for (const weight of ["10", "700"])
    expect(calculate({ ...example, weight }, "en").result).toBeDefined()
})
test("rejects ambiguous, malformed or out of range measurements", () => {
  for (const height of [
    "1.000",
    "1e2",
    "999",
    "1".repeat(25),
    "abc",
    "-1",
    "0",
  ])
    expect(calculate({ ...example, height }, "de").errors.height).toBe(
      "heightError"
    )
  for (const weight of ["9.99", "701", "-5", "x"])
    expect(calculate({ ...example, weight }, "en").errors.weight).toBe(
      "weightError"
    )
  for (const height of ["5.5", "0", "10"])
    expect(
      calculate({ ...example, height, heightUnit: "ft" }, "en").errors.height
    ).toBe("feetError")
  for (const inches of ["12", "-0.1", "x"])
    expect(
      calculate({ ...example, height: "5", heightUnit: "ft", inches }, "en")
        .errors.inches
    ).toBe("inchesError")
})
test("preserves measurements while switching units, clears invalid readings and restores an example", () => {
  render(<Calculator lang="en" messages={m} />)
  const [h, w] = screen.getAllByRole("combobox")
  function edit(el: HTMLElement, value: string) {
    fireEvent.change(el, { target: { value } })
  }
  function click(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  const fields = () => screen.getAllByRole("textbox") as HTMLInputElement[]
  screen.getByText(m.empty)
  click(m.example)
  edit(h!, "ft")
  edit(w!, "lb")
  expect(fields()[0]!.value).toBe("5")
  screen.getByText("22.49")
  edit(h!, "m")
  edit(w!, "kg")
  expect(fields().map((x) => x.value)).toEqual(["1.7", "65"])
  edit(h!, "ft")
  edit(fields()[1]!, "12")
  screen.getByText(m.inchesError)
  edit(h!, "cm")
  expect(fields()[0]!.value).toBe("")
  edit(fields()[0]!, "180")
  edit(fields()[1]!, "0")
  screen.getByText(m.weightError)
  edit(w!, "lb")
  expect(fields()[1]!.value).toBe("")
  edit(fields()[1]!, "180")
  screen.getByText("25.2")
  click(m.clear)
  screen.getByText(m.empty)
  edit(h!, "ft")
  edit(fields()[0]!, "6")
  edit(fields()[2]!, "180")
  screen.getByText("24.41")
})

test("imperial displays can be entered again at both metric limits", () => {
  for (const [height, weight] of [
    ["50", "10"],
    ["300", "700"],
  ] as const) {
    const base = calculate({ ...blank, height, weight }, "en")
    const imperial = {
      ...blank,
      ...base.showHeight("ft"),
      heightUnit: "ft",
      weight: base.showWeight("lb"),
      weightUnit: "lb",
    } as const
    expect(calculate(imperial, "en").errors).toEqual({})
  }
})
