import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { blank, example, calculate } from "./core/dti"
import m from "./messages/en.json"
afterEach(cleanup)
test("matches the CFPB example and replaces housing when applying the target", () => {
  const expected = {
    gross: "6,000.00",
    total: "2,000.00",
    share: "25.00%",
    ratio: "33.33%",
    target: { rate: "35.00%", limit: "1,600.00" },
  }
  expect(calculate(example, "monthly", "en").result).toEqual(expected)
  expect(
    calculate({ ...example, income: "72000" }, "yearly", "en").result
  ).toEqual(expected)
  expect(
    calculate({ ...example, housing: "0" }, "monthly", "en").result?.target
  ).toEqual(expected.target)
})
test("uses the unrounded income and floors the target ceiling", () => {
  const plan = { ...blank, income: "100", target: "100" }
  expect(calculate(plan, "weekly", "en").result).toMatchObject({
    gross: "433.33",
    target: { limit: "433.33" },
  })
  expect(calculate(plan, "biweekly", "en").result).toMatchObject({
    gross: "216.67",
    target: { limit: "216.66" },
  })
  expect(
    calculate({ ...plan, cards: "100" }, "monthly", "en").result?.target?.limit
  ).toBe("0.00")
  expect(
    calculate({ ...plan, student: "200" }, "monthly", "en").result
  ).toMatchObject({ ratio: "200.00%", target: { limit: null } })
  expect(
    calculate({ ...blank, income: "1000,50" }, "monthly", "de").result
  ).toMatchObject({ gross: "1.000,50", target: null })
})
test("validates payment amounts, targets, grouped input and empty values", () => {
  for (const income of [
    "0",
    "0.99",
    "1000000000000",
    "-1",
    "5e4",
    "1,000",
    "2.001",
    "1".repeat(33),
  ])
    expect(
      calculate({ ...example, income }, "monthly", "en").errors.has("income")
    ).toBe(true)
  expect(
    calculate({ ...example, other: "-5", target: "101" }, "monthly", "en")
      .errors
  ).toEqual(new Set(["other", "target"]))
  expect(calculate(blank, "monthly", "en").result).toBeNull()
})
test("loads and resets the example, changes pay frequency and shows errors", () => {
  render(<Client lang="en" messages={m} />)
  const btn = (name: string) => screen.getByRole("button", { name })
  const edit = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  fireEvent.click(btn(m.example))
  screen.getByText("33.33%")
  screen.getByText("1,600.00")
  edit(m.period, "yearly")
  screen.getByText(m.exceeded)
  edit(m.income, "0")
  screen.getByText(m.invalid)
  edit(m.income, "\u202e72000")
  screen.getByText("33.33%")
  edit(m.target, "101")
  screen.getByText(m.targetError)
  screen.getByText("33.33%")
  expect(btn(m.copy)).toHaveProperty("disabled", false)
  edit(m.target, "")
  edit(m.auto, "-1")
  screen.getByText(m.invalid)
  expect(btn(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(btn(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.income))
  screen.getByText(m.empty)
})

test("distinguishes a zero target from an invalid or absent one", () => {
  const plan = { ...blank, income: "500" }
  expect(
    calculate({ ...plan, target: "0" }, "monthly", "en").result?.target?.limit
  ).toBe("0.00")
  for (const target of ["", "bad", "101"]) {
    const { result, errors } = calculate(
      { ...example, target },
      "monthly",
      "en"
    )
    expect(result).toMatchObject({ ratio: "33.33%", target: null })
    expect(errors.has("target")).toBe(!!target)
  }
})
