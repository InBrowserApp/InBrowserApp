import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const app = <Calculator lang="en" messages={m} />
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("copies the requested form, clears results on errors and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(app)
  const input = screen.getByRole("textbox")
  click("Copy Scientific notation")
  expect(writeText).toHaveBeenCalledWith("4.56 × 10⁻⁵")
  fireEvent.change(input, { target: { value: "4e" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getAllByText("—")).toHaveLength(4)
  click(m.clear)
  expect(document.activeElement).toBe(input)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.example)
  expect(screen.getByText("4.56E-5")).toBeTruthy()
})
test("preserves input entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(app)
  screen.getByRole<HTMLInputElement>("textbox").value = "1.25E3"
  render(app, { container, hydrate: true })
  expect(screen.getByText("1250")).toBeTruthy()
})
