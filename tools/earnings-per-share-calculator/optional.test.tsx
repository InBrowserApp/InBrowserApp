import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

it("does not imply a preferred dividend when none is deducted", () => {
  render(<Client lang="en" messages={m} />)
  const preferred = screen.getByLabelText<HTMLInputElement>(m.preferred)
  expect(preferred.placeholder).toBe("0")
  for (const [label, value] of [
    [m.income, "-50000"],
    [m.shares, "100000"],
  ] as const)
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("-0.50")
  const load = screen.getByRole<HTMLButtonElement>("button", {
    name: m.example,
  })
  expect(load.disabled).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(load.disabled).toBe(false)
  fireEvent.click(load)
  expect(preferred.value).toBe("200000")
  screen.getByText("2.50")
})
