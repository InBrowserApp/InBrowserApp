import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })

it("copies the period and angular frequency, clears results and reloads SI inputs", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  screen.getByText("10 rad/s")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]?.[0]).toContain("0.6283185307 s")
  expect(copy.mock.calls[0]?.[0]).not.toMatch(/\p{Bidi_Control}/u)
  edit("Unit for Mass", "g")
  expect(fireEvent.mouseDown(button(m.clear))).toBe(false)
  fireEvent.click(button(m.clear))
  expect(button(m.copy).disabled).toBe(true)
  expect(document.activeElement).toBe(screen.getByLabelText(m.mass))
  screen.getByText(m.empty)
  fireEvent.click(button(m.example))
  screen.getByText("1.591549431 Hz")
})
it("solves for stiffness using milliseconds and keeps drafts when changing modes", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  edit(m.solve, "rate")
  edit(m.known, "period")
  edit("Unit for Period", "ms")
  edit(m.period, "1000")
  screen.getByText("78.95683521")
  edit("Unit for Spring constant", "N/mm")
  screen.getByText("0.07895683521")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]?.[0]).toContain("0.07895683521 N/mm")
  edit(m.known, "frequency")
  screen.getByText(m.empty)
  edit(m.known, "period")
  screen.getByText("0.07895683521")
  edit(m.solve, "motion")
  expect(screen.getByLabelText<HTMLInputElement>(m.rate).value).toBe("200")
  expect(
    screen.getByLabelText<HTMLSelectElement>("Unit for Spring constant").value
  ).toBe("N/m")
  screen.getByText("10 rad/s")
})
it("clears stale results during fractional input and flags zero on blur", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  const mass = screen.getByLabelText(m.mass)
  fireEvent.focus(mass)
  edit(m.mass, "0")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.blur(mass)
  screen.getByRole("alert")
  edit(m.mass, "0.5")
  screen.getByText("20 rad/s")
})

it("keeps pasted digits in reading order and stays empty on double clear", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.mass, "\u202e20\u202c")
  expect(screen.getByLabelText<HTMLInputElement>(m.mass).value).toBe("20")
  const clear = button(m.clear)
  fireEvent.click(clear, { detail: 1 })
  fireEvent.click(clear, { detail: 2 })
  expect(screen.getByLabelText<HTMLInputElement>(m.mass).value).toBe("")
  expect(button(m.copy).disabled).toBe(true)
})

it("describes length and sign errors at their respective inputs", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.mass, "1".repeat(49))
  edit(m.rate, "-2")
  for (const [name, message] of [
    [m.mass, m.tooLong],
    [m.rate, m.positive],
  ] as const) {
    const error = screen.getByText(message)
    expect(
      screen.getByLabelText(name).getAttribute("aria-describedby")
    ).toContain(error.id)
  }
})

it("isolates numbers with Latin units in right-to-left clipboard text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(button(m.example))
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(screen.getByRole("status").textContent).toBe(
    "Natural frequency · \u20661.591549431 Hz\u2069"
  )
  expect(copy.mock.calls[0]?.[0]).toContain("\u206610 rad/s\u2069")
})

it("starts without hidden measurements and clears drafts across modes", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.solve, "rate")
  edit(m.mass, "2")
  edit(m.frequency, "5")
  edit(m.solve, "mass")
  expect(button(m.copy).disabled).toBe(true)
  edit(m.rate, "1".repeat(49))
  screen.getByText(m.tooLong)
  fireEvent.click(button(m.clear))
  edit(m.solve, "motion")
  expect(screen.getByLabelText<HTMLInputElement>(m.mass).value).toBe("")
})

it("uses the same spring example for a one-second period and its frequency", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.solve, "rate")
  for (const known of ["frequency", "period"]) {
    edit(m.known, known)
    fireEvent.click(button(m.example))
    screen.getByText("78.95683521")
    fireEvent.click(button(m.clear))
  }
})

it("keeps keyboard focus on the known quantity when switching between frequency and period", () => {
  render(<Calculator lang="en" messages={m} />)
  edit(m.solve, "rate")
  const known = screen.getByLabelText(m.known)
  known.focus()
  edit(m.known, "period")
  expect(document.activeElement).toBe(known)
  edit(m.known, "frequency")
  expect(document.activeElement).toBe(known)
})
