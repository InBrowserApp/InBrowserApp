import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("updates output units and copies only current results, then resets the example", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="en" messages={m} />)
  const input = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const button = (name: string) =>
    screen.getByRole("button", { name }) as HTMLButtonElement
  expect(screen.getByText("25 W")).toBeTruthy()
  input("Unit for Work done by the force", "kJ")
  input("Elapsed time (optional) t", "")
  expect(screen.queryByText("25 W")).toBeNull()
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    "W = F d cos θ\nWork done by the force 0.25 kJ\nForce along the displacement 50 N"
  )
  input("Force F", "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(screen.getByText("25 W")).toBeTruthy()
  input("Displacement d", "0")
  expect(screen.getByText("0 W")).toBeTruthy()
})
