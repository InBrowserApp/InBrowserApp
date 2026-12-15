import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("edits an example, copies the annual rate, and removes stale results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const input = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("33.1%")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith("10%")
  input(m.start, "0")
  expect(screen.queryByText("10%")).toBeNull()
  expect(screen.getByText(m.startError)).toBeTruthy()
  click(m.clear)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(document.activeElement).toBe(screen.getByLabelText(m.start))
  click(m.example)
  input(m.years, "")
  input(m.months, "36")
  expect(screen.getByText("10%")).toBeTruthy()
})

test("keeps values entered before hydration", () => {
  const calculator = <Calculator lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  fireEvent.change(screen.getByLabelText(m.end), { target: { value: "80000" } })
  render(calculator, { container, hydrate: true })
  expect(screen.getByText("100%")).toBeTruthy()
  expect(screen.getByText("700%")).toBeTruthy()
})
