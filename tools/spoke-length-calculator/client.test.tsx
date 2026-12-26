import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/spokes"
afterEach(cleanup)

test("computes unequal flanges with independent crossing counts", () => {
  const input = example("en")
  const { result } = calculate(input, "en")
  expect(result?.quantity).toBe(16)
  expect(result?.left).toBeCloseTo(290.94528786081, 9)
  expect(result?.right).toBeCloseTo(290.2992771855, 9)
  const mixed = calculate({ ...input, leftCross: "0", rightCross: "4" }, "en")
  expect(mixed.result?.left).toBeCloseTo(
    Math.sqrt(271 ** 2 + 35 ** 2) - 1.3,
    10
  )
  expect(mixed.result?.right).toBeCloseTo(
    Math.sqrt(300 ** 2 + 26 ** 2 + 18 ** 2) - 1.3,
    10
  )
})
test("matches the 36 spoke, 60 degree reference geometry with localized measurements", () => {
  const { result } = calculate(
    {
      ...example("de"),
      erd: "602",
      count: "36",
      hole: "2,2",
      leftPcd: "39",
      leftDistance: "30",
    },
    "de"
  )
  expect(result?.left).toBeCloseTo(
    Math.sqrt(301 ** 2 + 19.5 ** 2 + 30 ** 2 - 301 * 19.5) - 1.1,
    9
  )
  expect(
    calculate({ ...example("ar"), hole: "٢٫٦" }, "ar").result?.left
  ).toBeCloseTo(290.945, 3)
})
test("rejects invalid dimensions, unsupported counts and excess crossings", () => {
  for (const [key, value] of Object.entries({
    count: "18",
    erd: "-10",
    leftDistance: "",
    rightDistance: "1e2",
    leftPcd: "2.6",
    rightPcd: "600",
    hole: "0",
    leftCross: "1.5",
    rightCross: "5",
  })) {
    const { result, errors } = calculate(
      { ...example("en"), [key]: value },
      "en"
    )
    expect(result).toBeNull()
    expect(Object.keys(errors)).toEqual(value ? [key] : [])
  }
})
test("updates the crossing limit and clears stale results before restoring the example", () => {
  render(<Client messages={m} lang="en" />)
  screen.getByText("290.9 mm")
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.count, { exact: false }), {
      target: { value },
    })
  change("20")
  expect(screen.getAllByRole("alert").map((p) => p.textContent)).toEqual(
    Array(2).fill(m.crossError.replace("{max}", "2"))
  )
  expect(screen.queryByText("290.9 mm")).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change("bad")
  screen.getByText(m.countError)
  change("")
  screen.getByText(m.empty)
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  screen.getByText("290.3 mm")
})

test("rejects overlapping spoke holes and holes reaching the rim", () => {
  const input = example("en")
  const { result, errors } = calculate(
    { ...input, leftPcd: "5.8", rightPcd: "598" },
    "en"
  )
  expect(result).toBeNull()
  expect(errors).toEqual({ leftPcd: "pcdError", rightPcd: "pcdError" })
  expect(
    calculate({ ...input, leftPcd: "13.4", rightPcd: "597.3" }, "en").result
  ).not.toBeNull()
})
