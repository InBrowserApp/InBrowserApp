import { fireEvent, render, screen, cleanup } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("keeps separate unit inputs, hides irrelevant gaps and recovers from an invalid edit", () => {
  render(<Client lang="en" messages={m} />)
  const choose = (name: string) =>
    fireEvent.click(screen.getByRole("radio", { name }))
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("12 7/16 × 31 in")
  fill(m.width, "14")
  choose(m.mm)
  choose(m.inset)
  screen.getByText("297 × 716 mm")
  fill(m.gap, "600")
  const error = screen.getByText(m.tooSmall)
  for (const name of [m.width, m.gap, m.clearance]) {
    const input = screen.getByLabelText(name)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.getAttribute("aria-describedby")).toBe(error.parentElement!.id)
  }
  expect(screen.getByLabelText(m.height).getAttribute("aria-invalid")).toBe(
    "false"
  )
  expect(screen.queryByText(m.copy)).toBeNull()
  choose(m.single)
  screen.getByText("596 × 716 mm")
  expect(screen.queryByLabelText(m.gap)).toBeNull()
  choose(m.inch)
  choose(m.overlay)
  choose(m.pair)
  screen.getByText("7 7/16 × 31 in")
  fill(m.height, "")
  screen.getByText(m.invalid)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("12 7/16 × 31 in")
})

test("starts in millimeters for metric locales", () => {
  render(<Client lang="fr" messages={m} />)
  screen.getByText("311 × 744 mm")
})
