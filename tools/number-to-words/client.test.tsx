import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, it, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("replaces the example, hides stale checks and recovers after invalid input", () => {
  render(<Client lang="de" messages={m} />)
  const input = screen.getByLabelText<HTMLInputElement>(m.input)
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, 7])
  expect(screen.getByRole("status").textContent).toBe(
    "one thousand two hundred forty-five point five zero"
  )
  expect(screen.getByDisplayValue("1245,50")).toBeTruthy()
  expect(
    screen.getByText("One thousand two hundred forty-five and 50/100")
  ).toBeTruthy()
  change("0,001")
  expect(screen.getByText(m.money)).toBeTruthy()
  expect(screen.queryByText(m.check)).toBeNull()
  change("1.000,00")
  expect(input.getAttribute("aria-invalid")).toBe("true")
  expect(screen.queryByText(m.us)).toBeNull()
  change("1,\u202e01")
  expect(input.value).toBe("1,01")
  expect(screen.getByText("one dollar and one cent")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
})
