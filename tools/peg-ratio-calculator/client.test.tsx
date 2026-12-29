import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import PegCalculator from "./client"
import { calculate, example, blank } from "./core/peg"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("uses percentage points and gets the same result from both examples", () => {
  for (const mode of ["direct", "shares"] as const) {
    expect(calculate(example[mode], mode, "en").result).toEqual({
      peg: "1.2",
      pe: "18×",
      growth: "15%",
    })
  }
  expect(
    calculate({ ...example.direct, growth: "0.15" }, "direct", "en").result?.peg
  ).toBe("120")
  expect(
    calculate({ ...example.direct, growth: "１５％" }, "direct", "ja").result
      ?.peg
  ).toBe("1.2")
  expect(
    calculate({ ...example.direct, growth: "١٥٪" }, "direct", "ar").result?.peg
  ).toBe((1.2).toLocaleString("ar"))
  expect(
    calculate(
      { ...example.direct, pe: "18,75", growth: "12,5 %" },
      "direct",
      "de"
    ).result?.peg
  ).toBe("1,5")
})

it("uses unrounded earnings multiples and keeps tiny ratios nonzero", () => {
  const input = { ...blank, price: "1", eps: "3", growth: "3" }
  expect(calculate({ ...input, eps: "6" }, "shares", "en").result?.peg).toBe(
    "0.05555555556"
  )
  expect(calculate(input, "shares", "en").result?.peg).toBe("0.1111111111")
  expect(
    calculate({ ...input, price: "0.00000000009" }, "shares", "en").result?.peg
  ).toBe("0.00000000001")
})
it("rejects nonpositive values and invalid formats in active fields only", () => {
  expect(
    calculate(
      { ...blank, price: "-1", eps: "0", growth: "-10" },
      "shares",
      "en"
    ).errors
  ).toEqual({ price: "positive", eps: "earnings", growth: "increase" })
  expect(
    calculate({ ...blank, pe: "0", growth: "1e2" }, "direct", "en").errors
  ).toEqual({ pe: "multiple", growth: "invalid" })
  expect(
    calculate({ ...blank, pe: "2".repeat(49) }, "direct", "en").errors.pe
  ).toBe("tooLong")
  expect(
    calculate({ ...example.direct, price: "bad" }, "direct", "en").result?.peg
  ).toBe("1.2")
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
  screen.getByText("1.2")
  fireEvent.click(button(m.shares))
  expect(button(m.copy).disabled).toBe(true)
  expect(field(m.growth).value).toBe("15")
  edit(m.price, "90")
  edit(m.eps, "5")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]?.[0]).toContain("PEG ratio · 1.2")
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
