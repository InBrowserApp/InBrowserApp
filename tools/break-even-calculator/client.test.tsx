import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const calculator = <Calculator lang="en" messages={m} />
function edit(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

test("copies units and clears stale results when a sale no longer covers costs", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(calculator)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith("84")
  expect(screen.getByText("200")).toBeTruthy()
  edit(m.cost, "25")
  expect(screen.getByText(m.impossible)).toBeTruthy()
  expect(screen.queryByText("84")).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  edit(m.price, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  fireEvent.click(button(m.example))
  edit(m.planned, "")
  expect(screen.getByText("84")).toBeTruthy()
  expect(screen.queryByText("200")).toBeNull()
})

test("uses a forecast entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  edit(m.planned, "83")
  render(calculator, { container, hydrate: true })
  expect(screen.getByText("-4")).toBeTruthy()
})
