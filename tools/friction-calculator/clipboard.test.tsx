import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import FrictionCalculator from "./client"
import m from "./messages/he.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("keeps the number and unit together in RTL notes and strips pasted bidi controls", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FrictionCalculator lang="he" messages={m} />)
  const normal = screen.getByLabelText<HTMLInputElement>(m.normal)
  fireEvent.change(normal, { target: { value: "\u2066120\u2069" } })
  expect(normal.value).toBe("120")
  fireEvent.change(screen.getByLabelText(m.coefficient), {
    target: { value: "0.25" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(m.kinetic + " = \u206630 N\u2069")
})
