import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { read, multiply } from "./core/multiply"
afterEach(cleanup)
function solve(a: string, b: string, lang = "en") {
  return multiply(read(a, lang)!, read(b, lang)!, lang)
}
test("preserves decimal places and rejects grouping, negatives and exponents", () => {
  expect(read("００３．４０", "ja")).toEqual({ digits: "340", places: 2 })
  expect(read("٣٤٧", "ar")?.digits).toBe("347")
  for (const n of [
    "",
    "1e3",
    "-3",
    "abc",
    "1,000",
    "1234567890123",
    "１".repeat(1000),
  ])
    expect(read(n, "en")).toBeNull()
  expect(solve("3,47", "2,6", "fr").answer).toBe("9,022")
  expect(solve(".000000000001", "10").answer).toBe("0.00000000001")
  expect(solve(".03", "1.1").answer).toBe("0.033")
  expect(solve("0.100", "10").answer).toBe("1")
  expect(solve("0", "999").answer).toBe("0")
  expect(solve("999999999999", "999999999999").answer).toBe(
    "999999999998000000000001"
  )
})
test("includes zero rows and moves the full final carry into the leading columns", () => {
  const { rows, answer } = solve("347", "206")
  expect(answer).toBe("71482")
  expect(rows.map((r) => r.value)).toEqual(["2082", "0", "69400"])
  expect(rows[0]!.steps.map((s) => [s.incoming, s.write, s.carry])).toEqual([
    [0, 2, 4],
    [4, 8, 2],
    [2, 20, 0],
  ])
})
test("explores rows, resets on edits, swaps, clears and restores", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("Write 8, carry 2")).toBeTruthy()
  fireEvent.click(button("347 × 20 = 6940, Places to shift left · 1"))
  expect(screen.getByText("694 × 10 = 6940")).toBeTruthy()
  edit(m.second, "2006")
  fireEvent.click(button("347 × 0 = 0, Places to shift left · 1"))
  expect(screen.getByText("0 × 10 = 0")).toBeTruthy()
  fireEvent.click(button("347 × 0 = 0, Places to shift left · 2"))
  expect(screen.getByText("0 × 100 = 0")).toBeTruthy()
  edit(m.second, "2.6")
  edit(m.first, "3.47")
  expect(screen.getByText("9.022")).toBeTruthy()
  expect(button("347 × 6 = 2082").getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(m.swap))
  expect(screen.getByDisplayValue("2.6")).toBe(screen.getByLabelText(m.first))
  edit(m.first, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("9.022")).toBeNull()
  edit(m.second, "-1")
  expect(screen.getAllByRole("alert")).toHaveLength(1)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.first))
  fireEvent.click(button(m.example))
  expect(screen.getByText("Write 20")).toBeTruthy()
})
