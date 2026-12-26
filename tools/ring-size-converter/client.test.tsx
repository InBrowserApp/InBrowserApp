import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, it, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
it("switches scales, edits localized measurements and clears stale results", () => {
  render(<Client lang="de" messages={m} />)
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("N½")
  change(m.from, "diameter")
  expect(screen.getByDisplayValue("17,32")).toBeTruthy()
  change(m.diameter, "80")
  expect(screen.getByRole("alert")).toBeTruthy()
  expect(screen.queryByRole("button")).toBeNull()
  change(m.diameter, "")
  expect(screen.queryByRole("alert")).toBeNull()
  change(m.diameter, "19")
  expect(status.textContent).toContain("59,69")
  change(m.from, "eu")
  change(m.size, "78")
  expect(status.textContent).toContain("—")
  change(m.from, "uk")
  expect(status.textContent).toBe(m.empty)
  change(m.size, "C")
  expect(status.textContent).toContain("40")
})
