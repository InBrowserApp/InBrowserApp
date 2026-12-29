import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import PegCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const field = (name: string) => screen.getByLabelText<HTMLInputElement>(name)
const edit = (name: string, value: string) =>
  fireEvent.change(field(name), { target: { value } })
it("keeps growth while switching and clears the hidden draft too", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<PegCalculator messages={m} lang="en" />)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(screen.getByText("1.2").closest("dl"))
  fireEvent.click(button(m.shares))
  expect(button(m.copy).disabled).toBe(true)
  expect(field(m.growth).value).toBe("15")
  edit(m.price, "90")
  edit(m.eps, "5")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    `${m.peg} · 1.2\n${m.pe} · 18×\n${m.growth} · 15%`
  )
  expect(fireEvent.mouseDown(button(m.clear))).toBe(false)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(field(m.price))
  fireEvent.click(button(m.direct))
  expect(field(m.pe).value).toBe("")
})
it("removes stale results while typing and validates zero on blur", () => {
  render(<PegCalculator messages={m} lang="he" />)
  fireEvent.click(button(m.example))
  const growth = field(m.growth)
  fireEvent.focus(growth)
  for (const text of ["0", ".", "-"]) {
    edit(m.growth, text)
    expect(button(m.copy).disabled).toBe(true)
    expect(screen.queryByRole("alert")).toBeNull()
  }
  edit(m.growth, "0")
  fireEvent.blur(growth)
  screen.getByText(m.increase)
  edit(m.growth, "\u206615%\u2069")
  screen.getByText("1.2")
})

it("allows an example on a blank form without losing a hidden P/E", () => {
  render(<PegCalculator messages={m} lang="en" />)
  edit(m.pe, "24")
  expect(button(m.example).disabled).toBe(true)
  fireEvent.click(button(m.shares))
  fireEvent.click(button(m.example))
  screen.getByText("1.2")
  fireEvent.click(button(m.direct))
  expect(field(m.pe).value).toBe("24")
  screen.getByText("1.6")
})

it("retains very small positive ratios in both the display and copied result", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<PegCalculator messages={m} lang="en" />)
  edit(m.pe, "0.00000000001")
  edit(m.growth, "10")
  screen.getByText("0.000000000001")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]?.[0]).toContain("PEG ratio · 0.000000000001")
})
