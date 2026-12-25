import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Gantt from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
test("builds a diagram and hides stale exports after edits", () => {
  Object.defineProperty(SVGElement.prototype, "getComputedTextLength", {
    configurable: true,
    value: () => 32,
  })
  try {
    render(<Gantt lang="en" messages={m} />)
    expect(
      screen.getByRole("img").querySelector("desc")?.textContent
    ).toContain("Development")
    const data = screen.getByLabelText(m.data)
    fireEvent.change(data, { target: { value: "Text,2024-01-02,2024-01-01" } })
    expect(screen.getByRole("alert").textContent).toBe(
      m.reversed.replace("{row}", "1")
    )
    expect(screen.queryByRole("img")).toBeNull()
    expect(screen.queryByText(m.svg)).toBeNull()
    fireEvent.click(screen.getByText(m.clear))
    fireEvent.click(screen.getByText(m.example))
    expect(screen.getByRole("img")).toBeTruthy()
    fireEvent.change(screen.getByLabelText(m.title), {
      target: { value: "x".repeat(61) },
    })
    expect(screen.getByRole("alert").textContent).toBe(m.titleError)
  } finally {
    Reflect.deleteProperty(SVGElement.prototype, "getComputedTextLength")
  }
})
