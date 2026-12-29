import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { expect, it, afterEach, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("copies the example, suppresses unfinished sign alerts and clears stale results", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const income = screen.getByLabelText(m.income)
  click(m.example)
  expect(document.activeElement).toBe(income)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    `${m.eps} · 2.50\n${m.available} · 1,000,000`
  )
  fireEvent.change(income, { target: { value: "-" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByText("2.50")).toBeNull()
  fireEvent.blur(income)
  screen.getByText(m.invalid)
  click(m.clear)
  screen.getByText(m.empty)
})
it("isolates amounts in RTL clipboard text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    `${m.eps} · \u20662.50\u2069\n${m.available} · \u20661,000,000\u2069`
  )
})

it("waits for fractional share counts in millions, but rejects zero on blur", () => {
  render(<Calculator lang="de" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.income, "1")
  const shares = screen.getByLabelText(m.shares)
  fireEvent.focus(shares)
  edit(m.shares, "0")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  edit(m.shares, "0,4")
  screen.getByText("2,50")
  const preferred = screen.getByLabelText(m.preferred)
  fireEvent.focus(preferred)
  edit(m.preferred, "0")
  edit(m.preferred, ",")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByText("2,50")).toBeNull()
  edit(m.preferred, "")
  fireEvent.focus(shares)
  edit(m.shares, "0,0")
  expect(screen.queryByText("2,50")).toBeNull()
  fireEvent.blur(shares)
  screen.getByText(m.positive)
})

it("clears a pending zero share count without moving the button on blur", () => {
  render(<Calculator lang="en" messages={m} />)
  const shares = screen.getByLabelText<HTMLInputElement>(m.shares)
  shares.focus()
  fireEvent.change(shares, { target: { value: "0" } })
  const clear = screen.getByRole("button", { name: m.clear })
  expect(fireEvent.mouseDown(clear)).toBe(false)
  fireEvent.click(clear)
  expect(shares.value).toBe("")
  expect(document.activeElement).toBe(screen.getByLabelText(m.income))
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.change(shares, { target: { value: "-1" } })
  screen.getByText(m.positive)
  expect(screen.queryByText(m.empty)).toBeNull()
})

it("does not imply a preferred dividend when none is deducted", () => {
  render(<Calculator lang="en" messages={m} />)
  const preferred = screen.getByLabelText<HTMLInputElement>(m.preferred)
  expect(preferred.placeholder).toBe("0")
  for (const [label, value] of [
    [m.income, "-50000"],
    [m.shares, "100000"],
  ] as const)
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("-0.50")
  const load = screen.getByRole<HTMLButtonElement>("button", {
    name: m.example,
  })
  expect(load.disabled).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(load.disabled).toBe(false)
  fireEvent.click(load)
  expect(preferred.value).toBe("200000")
  screen.getByText("2.50")
})

it("displays the full EPS when a small dividend changes a large amount", () => {
  render(<Calculator lang="de" messages={m} />)
  for (const [label, value] of [
    [m.income, "999999999999999"],
    [m.preferred, "0,01"],
    [m.shares, "1"],
  ] as const) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  screen.getByText("999999999999998,99")
})
