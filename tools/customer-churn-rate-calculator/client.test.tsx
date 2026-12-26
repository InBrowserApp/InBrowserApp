import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./churn"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const sample = { start: "500", lost: "25", end: "540", added: "65" }

test("separates growth from retention of the original customers", () => {
  const direct = calculate(sample, false, "en")
  expect(direct.result).toEqual({
    churn: "5%",
    retention: "95%",
    lost: "25",
    kept: "475",
  })
  expect(calculate({ ...sample, lost: "" }, true, "en")).toEqual(direct)
})

test("allows zero remaining customers and zero losses", () => {
  expect(
    calculate({ ...sample, end: "0", added: "0" }, true, "en").result
  ).toMatchObject({ churn: "100%", kept: "0" })
  expect(calculate({ ...sample, lost: "0" }, false, "en").result).toMatchObject(
    { churn: "0%", retention: "100%" }
  )
  expect(
    calculate({ ...sample, start: "999,999,999", lost: "1" }, false, "en")
      .result?.churn
  ).toBe("0.0000001%")
})

test("parses local group separators and digits", () => {
  for (const lang of ["fr", "no", "pl", "ru", "sv", "hi", "th"]) {
    const start = (999999999).toLocaleString(lang).replace(/\s/g, " ")
    expect(
      calculate({ ...sample, start, lost: "1" }, false, lang).result
    ).toBeDefined()
  }
  expect(
    calculate({ ...sample, start: "1 00" }, false, "fr").errors.start
  ).toBe("invalid")
  expect(
    calculate({ ...sample, start: "1.000", lost: "12" }, false, "de").result
      ?.churn
  ).toBe("1,2 %")
  expect(
    calculate({ ...sample, start: "٥٠٠", lost: "٢٥" }, false, "ar").result
      ?.churn
  ).toBe((0.05).toLocaleString("ar", { style: "percent" }))
})

test("distinguishes inconsistent counts from missing or malformed inputs", () => {
  expect(calculate({ ...sample, start: "0" }, false, "en").errors.start).toBe(
    "invalid"
  )
  expect(calculate({ ...sample, lost: "501" }, false, "en").errors.lost).toBe(
    "tooMany"
  )
  expect(calculate({ ...sample, added: "541" }, true, "en").errors.added).toBe(
    "tooNew"
  )
  expect(calculate({ ...sample, added: "39" }, true, "en").errors.added).toBe(
    "tooFew"
  )
  expect(calculate({ ...sample, start: "" }, true, "en")).toEqual({
    errors: {},
  })
  expect(calculate({ ...sample, added: "" }, true, "en")).toEqual({
    errors: {},
  })
  for (const lost of ["-2", "3.1", "1e3", "1,000,000,000"]) {
    expect(calculate({ ...sample, lost }, false, "en").errors.lost).toBe(
      "invalid"
    )
  }
})

test("preserves entries across modes, recovers from errors and clears both modes", () => {
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.lost, "-1")
  screen.getByText("Enter a whole number from 0 to 999,999,999.")
  change(m.start, "0")
  screen.getByText("Enter a whole number from 1 to 999,999,999.")
  expect(screen.queryByRole("button", { name: m.example })).toBeNull()
  click(m.clear)
  click(m.example)
  change(m.lost, "55")
  screen.getByText("11%")
  click(m.balance)
  change(m.added, "8")
  screen.getByText(m.tooFew)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  change(m.added, "65")
  screen.getByText("95%")
  click(m.direct)
  screen.getByText("11%")
  click(m.clear)
  click(m.balance)
  expect(screen.getByLabelText(m.end)).toHaveProperty("value", "")
  expect(screen.queryByRole("alert")).toBeNull()
})
