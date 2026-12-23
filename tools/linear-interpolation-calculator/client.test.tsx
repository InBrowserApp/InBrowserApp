import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("shows neighbors, flags extrapolation and copies a localized estimate", async () => {
  render(<Client lang="de" messages={m} />)
  expect(screen.getByText("33")).toBeTruthy()
  expect(screen.getByText("(10; 24) · (20; 42)")).toBeTruthy()
  fill(m.target, "31,5")
  expect(screen.getByText(m.warning)).toBeTruthy()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() => expect(copy).toHaveBeenCalledWith("46,6"))
  fill(m.target, "10")
  expect(screen.getByText(m.copy)).toBeTruthy()
  expect(screen.queryByText(m.warning)).toBeNull()
  expect(screen.getByText("(10; 24)")).toBeTruthy()
})
test("drops stale results, clears to the table and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  fill(m.target, "2".repeat(129))
  expect(screen.getByText(m.limit)).toBeTruthy()
  fill(m.target, "oops")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidX)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.pairs))
  expect(screen.queryByRole("alert")).toBeNull()
  fill(m.pairs, "1 5")
  expect(screen.getByText(m.needPairs)).toBeTruthy()
  fill(m.pairs, "1 5\n1 8")
  expect(screen.getByText(m.duplicate.replace("{line}", "2"))).toBeTruthy()
  fill(m.pairs, "1 5\n3 5")
  fill(m.target, "2")
  expect(screen.getByText("5")).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("33")).toBeTruthy()
})
