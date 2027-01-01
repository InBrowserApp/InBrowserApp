import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import { calculate } from "./core/twr"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const calc = (start: string, rows: string) => calculate(start, rows, "en")
test("links unrounded factors and separates final withdrawals from investment performance", () => {
  const result = calc("1000", "1100 900\n1900 -400\n1650 -1650").result!
  expect(result.rate).toBe("14.95%")
  expect(result.net).toBe("-1,150.00")
  expect(result.ending).toBe("0.00")
  expect(result.gain).toBe("150.00")
  expect(result.periods.map((p) => p.return)).toEqual(["10%", "-5%", "10%"])
  expect(
    calculate(
      "１０００．００",
      "１１００；＋９００\n１９００　－４００\n１６５０ ０",
      "ja"
    ).result?.rate
  ).toBe("14.95%")
  expect(calc("3", "4 0\n3 0").result?.rate).toBe("0%")
  expect(calc("100", "0 0").result?.rate).toBe("-100%")
  expect(calculate("1,25", "2,50 ; +1,50\r\n2,00\t−1", "de").result?.gain).toBe(
    "-0,75"
  )
})
test("preserves signs near zero and distinguishes near-total loss from total loss", () => {
  expect(calc("1000000", "1000000.01 0").result?.rate).toBe("0% < r < 0.0001%")
  expect(calc("1000000", "999999.99 0").result?.rate).toBe("-0.0001% < r < 0%")
  expect(calc("1000000", "0.01 0").result?.rate).toBe("> -100%")
  expect(calc("1", "100000 0").result?.rate).toBe("> 1,000,000%")
})
test("rejects malformed or unfunded periods", () => {
  for (const row of [
    "1",
    "1,000 0",
    "１，０００ ０",
    "0 invalid",
    "1 0 2",
    "-2 0",
    "1.001 1",
    "2e4 0",
    "100;",
  ]) {
    expect(calc("10", "10 0\n" + row).problem).toEqual({
      kind: "lineError",
      line: 2,
    })
  }
  expect(calc("10", "5 -6").problem?.kind).toBe("overdrawn")
  expect(calc("10", "5 -5\n10 0").problem?.kind).toBe("unfunded")
  expect(calc("10", "10 0\n".repeat(501)).problem?.kind).toBe("limit")
  expect(calc("10", "1".repeat(20001)).problem?.kind).toBe("limit")
  expect(calc("10", "").result).toBeUndefined()
  expect(calc("-1", "1 0").openingError).toBe(true)
})
test("clears both fields, removes stale output and reloads the example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  expect(screen.getByText("14.95%")).toBeTruthy()
  change(m.rows, "1000 0\n1 -2")
  expect(screen.getByRole("alert").textContent).toBe(
    m.overdrawn.replace("{line}", "2")
  )
  const rows = screen.getByLabelText<HTMLTextAreaElement>(m.rows)
  fireEvent.click(button(m.overdrawn.replace("{line}", "2")))
  expect(document.activeElement).toBe(rows)
  expect(rows.value.slice(rows.selectionStart, rows.selectionEnd)).toBe("1 -2")
  change(m.rows, "1 -2")
  fireEvent.click(button(m.overdrawn.replace("{line}", "1")))
  expect(rows.selectionStart).toBe(0)
  change(m.rows, "10 0\n".repeat(501))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(screen.queryByRole("table")).toBeNull()
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  change(m.opening, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.openingError)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  change(m.rows, "999999999999 0")
  change(m.opening, "1000000")
  change(m.rows, "1000000.01 0")
  expect(screen.getByRole("status").textContent).toContain("0% < r < 0.0001%")
  expect(screen.getByRole("table")).toBeTruthy()
})
