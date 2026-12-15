import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test } from "vitest"
import TipCalculator from "./client"
import { calculate, moneyFormatter } from "./core/tip"
import m from "./messages/en.json"

afterEach(cleanup)
const ui = <TipCalculator lang="en" messages={m} />
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const read = () => screen.getByRole("status").textContent
test("excludes tax only from the tip and clears amounts for a new bill", () => {
  render(ui)
  expect(read()).toContain("—")
  edit(m.bill, "108")
  fireEvent.click(screen.getByRole("button", { name: "18%" }))
  expect(read()).toContain("19.44")
  expect(read()).toContain("127.44")
  edit(m.tax, "8")
  edit(m.people, "3")
  for (const amount of ["18.00", "126.00", "42.00", "100.00"])
    expect(read()).toContain(amount)
  edit(m.tax, "109")
  expect(screen.getByRole("alert").textContent).toBe(m.taxError)
  expect(read()).not.toContain("126.00")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.bill))
  expect(screen.getByLabelText(m.tax)).toHaveProperty("value", "")
  expect(screen.getByLabelText(m.people)).toHaveProperty("value", "3")
})
test("shows exact counts for unequal cents and removes stale shares on errors", () => {
  render(ui)
  edit(m.bill, "100")
  edit(m.rate, "0%")
  edit(m.people, "3")
  expect(read()).toContain("1 × 33.34")
  expect(read()).toContain("2 × 33.33")
  edit(m.people, "101")
  expect(screen.getByRole("alert").textContent).toBe(m.peopleError)
  expect(read()).not.toContain("33.34")
  edit(m.people, "2.5")
  expect(screen.getByRole("alert").textContent).toBe(m.peopleError)
  edit(m.people, "")
  edit(m.bill, "-20")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
test("keeps a bill entered during hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(ui)
  edit(m.bill, "50")
  render(ui, { container, hydrate: true })
  expect(read()).toContain("57.50")
})
test.each([
  ["en", "0.05", "10", 1n],
  ["en", "0.05", "9.99", 0n],
  ["de", "12,50", "12,5 %", 156n],
  ["ar", "٤٠٫٥", "١٠٪", 405n],
  ["tr", "40", "%5", 200n],
  ["ja", "１００", "１０％", 1000n],
] as const)(
  "rounds %s bill %s at rate %s once",
  (lang, bill, rate, expected) => {
    expect(
      calculate({ bill, rate, people: "1", tax: "" }, lang).result?.tip
    ).toBe(expected)
  }
)
test.each(["0,010", "1e2", "%20%", "1234567890123", "1.001"])(
  "rejects %s as a rate",
  (rate) => {
    expect(
      calculate({ bill: "10", rate, people: "1", tax: "" }, "en").errors.rate
    ).toBe("invalid")
  }
)
test("formats exact large decimal totals", () => {
  expect(moneyFormatter("en")(123456789012345678901n)).toBe(
    "1,234,567,890,123,456,789.01"
  )
})
