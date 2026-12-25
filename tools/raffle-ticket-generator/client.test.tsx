import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Generator from "./client"
import { fit, sequence } from "./core/tickets"
import m from "./messages/en.json"

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    measureText: (value: string) => ({ width: value.length * 50 }),
  } as CanvasRenderingContext2D)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("preserves leading zeros, expands width and recognizes local numerals", () => {
  expect(sequence(" ００۹٨ ", "๔").numbers).toEqual([
    "0098",
    "0099",
    "0100",
    "0101",
  ])
  expect(sequence("९९", "2").numbers).toEqual(["99", "100"])
  expect(sequence("0", "300").numbers?.at(-1)).toBe("299")
})
test("rejects invalid starting numbers, fractions and unbounded batches", () => {
  for (const start of ["", "1.1", "-1", "123456789", "1e3"])
    expect(sequence(start, "1").error).toBe("startError")
  for (const count of ["", "1.1", "-1", "0", "301"])
    expect(sequence("1", count).error).toBe("countError")
})
test("fits both lines within the usable area and flags overflow", () => {
  expect(fit("\u200b", "").error).toBe("required")
  expect(fit("A".repeat(30), "").titleSize).toBeCloseTo(3.6)
  expect(fit("A".repeat(42), "").error).toBe("title")
  expect(fit("Prize", "A".repeat(201)).error).toBe("details")
})
function edit(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
const sheets = () => document.querySelectorAll(".raffle-sheet")
test("prints both halves in order without padding a partially filled page", () => {
  vi.stubGlobal("print", vi.fn())
  render(<Generator messages={m} lang="en" />)
  expect(sheets()).toHaveLength(10)
  edit(m.start, "0098")
  edit(m.count, "8")
  edit(m.details, "Saturday")
  edit(m.paper, "letter")
  expect(
    document.querySelector(".raffle-print")?.getAttribute("data-paper")
  ).toBe("letter")
  expect(sheets()).toHaveLength(2)
  expect(sheets()[1]?.children).toHaveLength(2)
  expect(
    Array.from(
      document.querySelectorAll(".raffle-print strong"),
      (el) => el.textContent
    )
  ).toEqual(
    Array.from({ length: 16 }, (_, i) =>
      String(98 + Math.floor(i / 2)).padStart(4, "0")
    )
  )
  expect(sheets()[1]?.textContent).toContain("Saturday")
  fireEvent.click(screen.getByText(m.print))
  expect(window.print).toHaveBeenCalledOnce()
  edit(m.start, "99999999")
  expect(screen.getByRole("alert").textContent).toContain("99999992")
  expect(sheets()).toHaveLength(0)
  edit(m.count, "1")
  expect(sheets()[0]?.children).toHaveLength(1)
})
test("removes stale print sheets on error and restores them on correction", () => {
  render(<Generator messages={m} lang="en" />)
  for (const [label, value, message] of [
    [m.title, "", m.required],
    [m.title, "W".repeat(50), m.long],
    [m.details, "W".repeat(60), m.long],
    [m.start, "?", m.startError],
    [m.count, "0", m.countError],
  ] as const) {
    edit(label, value)
    expect(screen.getByRole("alert").textContent).toBe(message)
    expect(sheets()).toHaveLength(0)
    expect(screen.getByRole("button")).toHaveProperty("disabled", true)
    edit(label, "1")
    expect(screen.getByRole("button")).toHaveProperty("disabled", false)
  }
})

test("measures and renders the same text when pasting spreadsheet cells", () => {
  const layout = fit(" 3 PM\t4 PM\t5 PM\t6 PM\t7 PM ", " May 2\tMain  Hall ")
  expect(layout.title).toBe("3 PM 4 PM 5 PM 6 PM 7 PM")
  expect(layout.details).toBe("May 2 Main  Hall")
})
