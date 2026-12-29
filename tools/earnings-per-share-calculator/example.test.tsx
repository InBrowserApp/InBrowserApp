import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

it("keeps manual figures intact and shows an omitted dividend as zero", () => {
  render(<Calculator lang="en" messages={m} />)
  const income = screen.getByLabelText<HTMLInputElement>(m.income)
  const load = screen.getByRole<HTMLButtonElement>("button", {
    name: m.example,
  })
  const preferred = screen.getByLabelText<HTMLInputElement>(m.preferred)
  expect(preferred.placeholder).toBe("0")
  fireEvent.change(income, { target: { value: "-50000" } })
  expect(load.disabled).toBe(true)
  fireEvent.change(screen.getByLabelText(m.shares), {
    target: { value: "100000" },
  })
  screen.getByText("-0.50")
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(load.disabled).toBe(false)
  fireEvent.click(load)
  expect(document.activeElement).toBe(income)
  expect(preferred.value).toBe("200000")
  screen.getByText("2.50")
})
