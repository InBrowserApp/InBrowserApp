import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("updates joined runs, keeps unit inputs independent, and clears stale results", () => {
  render(<Calculator lang="en" messages={m} />)
  function click(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  expect(screen.getByText("8")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.closed))
  expect(screen.getByText(m.loop)).toBeTruthy()
  click(m.add)
  const length = screen.getByLabelText("Run length 3 (m)")
  fireEvent.change(length, { target: { value: "5" } })
  expect(screen.getAllByText("9")).toHaveLength(2)
  click("ft")
  expect(screen.getByText("51 ft")).toBeTruthy()
  click("m")
  expect(screen.getByLabelText("Run length 3 (m)")).toHaveProperty("value", "5")
  click("Remove run 3")
  expect(screen.getByText(m.loop)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
})
