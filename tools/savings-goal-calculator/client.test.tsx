import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("edits an example, copies the monthly deposit, and removes stale results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const input = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("462.42")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith("314.07")
  input(m.goal, "0")
  expect(screen.queryByText("314.07")).toBeNull()
  expect(screen.getByText(m.goalError)).toBeTruthy()
  click(m.clear)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(document.activeElement).toBe(screen.getByLabelText(m.goal))
  click(m.example)
  input(m.years, "")
  input(m.months, "24")
  expect(screen.getByText("314.07")).toBeTruthy()
})

test("keeps values entered before hydration", () => {
  const calculator = <Calculator lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  fireEvent.change(screen.getByLabelText(m.goal), { target: { value: "1000" } })
  render(calculator, { container, hydrate: true })
  expect(screen.getByText(m.covered)).toBeTruthy()
  expect(screen.getAllByText("0.00")).toBeTruthy()
})
