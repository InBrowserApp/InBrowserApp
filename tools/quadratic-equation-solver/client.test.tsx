import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Solver from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("copies both roots, edits signs and clears for a new equation", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Solver messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const enter = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("x² − 5x + 6 = 0")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith("3\n2")
  click("Change the sign of b")
  expect(screen.getByText("x₁ = -3")).toBeTruthy()
  click("Change the sign of b")
  enter("a", "0")
  expect(screen.getByText(m.zero)).toBeTruthy()
  expect(screen.queryByText(m.real)).toBeNull()
  enter("a", "x")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  click(m.clear)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  enter("b", "0")
  expect(screen.getByText(m.complex)).toBeTruthy()
  enter("c", "0")
  expect(screen.getByText(m.double)).toBeTruthy()
})

test("changes the sign of a pasted Arabic coefficient with a direction mark", () => {
  render(<Solver messages={m} lang="ar" />)
  const field = screen.getByLabelText("b")
  fireEvent.change(field, { target: { value: "\u061c-٥" } })
  fireEvent.click(screen.getByRole("button", { name: "Change the sign of b" }))
  expect(field).toHaveProperty("value", "٥")
  expect(screen.getByText("x₁ = -3")).toBeTruthy()
})
