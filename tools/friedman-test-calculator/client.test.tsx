import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
it("shows the sample, clears stale tables and guides input", () => {
  render(<Client lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const status = screen.getByRole("status")
  expect(status.textContent).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect(status.textContent).toContain("0.00015674825")
  expect(screen.getAllByRole("table")).toHaveLength(1)
  change("1 2\n3 x")
  screen.getByText(m.invalid.replace("{row}", "2").replace("{column}", "2"))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  change("1 2")
  expect(status.textContent).toContain(m.few)
  change("1;2;\n3;4;")
  screen.getByText(m.incomplete.replace("{row}", "1"))
  change("1\n2")
  expect(status.textContent).toBe(m.few)
  change("1 1 1\n2 2 2")
  screen.getByText(m.constant)
  change("1".repeat(33))
  screen.getByText(m.limit)
  change("1 2 3\n1 2 3")
  expect(status.textContent).toContain(m.small)
  change("1 2 3 4 5 6 7\n".repeat(100))
  expect(status.textContent).toContain("< 10⁻¹²")
  expect(screen.queryByText(m.small)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(status.textContent).toBe(m.empty)
})
