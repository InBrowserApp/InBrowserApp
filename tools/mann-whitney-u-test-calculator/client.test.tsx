import { expect, it, afterEach } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("clears, restores and invalidates stale results", () => {
  render(<Tool lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("0.01587302")
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.a))
  fireEvent.click(screen.getByText(m.example))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.b, "1 2 ?")
  screen.getByText(m.invalid.replace("{n}", "3"))
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.b, "2")
  screen.getByText(m.size)
  change(m.b, "2 2")
  change(m.a, "2 2")
  screen.getByText(m.equal)
  change(m.b, "1 ".repeat(40))
  screen.getByText(m.approx)
})
it("bounds very small and near-one tails in RTL output", () => {
  render(<Tool lang="he" messages={m} />)
  for (const [label, n] of [
    [m.a, "1"],
    [m.b, "2"],
  ] as const)
    fireEvent.change(screen.getByLabelText(label), {
      target: { value: (n + " ").repeat(17) },
    })
  screen.getByText(m.exact)
  expect(screen.getAllByText("< 0.000001")).toHaveLength(2)
  fireEvent.change(screen.getByLabelText(m.a), {
    target: { value: "1 ".repeat(16) + "2" },
  })
  fireEvent.change(screen.getByLabelText(m.b), {
    target: { value: "2 ".repeat(16) + "1" },
  })
  screen.getByText("> 0.999999")
})
