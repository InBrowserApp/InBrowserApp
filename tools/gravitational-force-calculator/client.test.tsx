import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("converts units, copies the result and removes stale output while editing", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { rerender } = render(<Client messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const force = () => screen.getAllByRole("definition")[0]!.textContent
  click(m.example)
  expect(force()).toBe("1.001145 × 10⁻¹⁰ N")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1.001145e-10 N")
  )
  change(m.first, "5.972e")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(force()).toBe("—")
  fireEvent.blur(screen.getByLabelText(m.first))
  screen.getByRole("alert")
  change(m.first, "5.972e24")
  change(m.second, "1000")
  change(m.distance, "6771")
  change(m.unit.replace("{field}", m.distance), "km")
  expect(force()).toBe("8694.00519 N")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("8694.00519 N")
  )
  rerender(<Client messages={m} lang="ar" />)
  click(m.copy)
  expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("\u2066"))
  click(m.clear)
  expect(force()).toBe("—")
  expect(document.activeElement).toBe(screen.getByLabelText(m.first))
})

it("resets units even before entering masses", () => {
  render(<Client messages={m} lang="en" />)
  const distance = screen.getByLabelText<HTMLSelectElement>(
    m.unit.replace("{field}", m.distance)
  )
  fireEvent.change(distance, { target: { value: "km" } })
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(distance.value).toBe("m")
})

it("shows and copies forces beyond the native number range", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  for (const name of [m.first, m.second, m.distance]) {
    fireEvent.change(screen.getByLabelText(name), {
      target: { value: name === m.distance ? "1e-100" : "1e100" },
    })
  }
  expect(screen.getAllByRole("definition")[0]!.textContent).toBe(
    "6.6743 × 10³⁸⁹ N"
  )
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("6.6743e389 N")
  )
})
