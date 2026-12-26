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
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.queryByRole("button")).toBeNull()
  change(m.diameter, "")
  expect(screen.queryByText(m.invalid)).toBeNull()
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

it("prefills from the last edit and only emphasizes an exact US chart row", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  for (const key of ["uk", "eu", "diameter", "circumference"])
    change(m.from, key)
  expect(screen.getByDisplayValue("54.41")).toBeTruthy()
  expect(screen.getByText(m.circumferenceHint)).toBeTruthy()
  expect(screen.queryByText(m.hint)).toBeNull()
  change(m.from, "diameter")
  change(m.diameter, "19")
  expect(container.querySelector("tr.font-semibold")).toBeNull()
  change(m.from, "us")
  expect(container.querySelector("tr.font-semibold th")?.textContent).toBe("9")
  change(m.from, "diameter")
  expect(screen.getByDisplayValue("19")).toBeTruthy()
})
