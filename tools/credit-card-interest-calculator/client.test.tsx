import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { expect, test, afterEach, vi } from "vitest"
import { calculate, type Cycle } from "./core/cycle"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const cycle: Cycle = {
  opening: "10",
  apr: "18",
  basis: 360,
  start: "2024-02-29",
  end: "2024-02-29",
  entries: [],
}
test("charges half a cent once, includes leap day and rejects invalid precision", () => {
  expect(calculate(cycle, "en").result?.interest).toBe(1n)
  expect(
    calculate({ ...cycle, end: "2024-03-01" }, "en").result?.interest
  ).toBe(1n)
  expect(
    calculate({ ...cycle, opening: "１０，２５", apr: "０" }, "de").result
      ?.closing
  ).toBe(1025n)
  for (const opening of ["-1", "0.001", "1.2e1", "1234567890123"])
    expect(calculate({ ...cycle, opening }, "en").result).toBeUndefined()
  for (const apr of ["", "100.0001", "1.23456"])
    expect(calculate({ ...cycle, apr }, "en").errors.apr).toBe(true)
  for (const end of ["2024-02-27", "2024-05-01", ""])
    expect(calculate({ ...cycle, end }, "en").errors.range).toBe(true)
})
test("nets same-day entries and carries credit without paying interest on it", () => {
  expect(
    calculate(
      {
        ...cycle,
        end: "2024-03-01",
        entries: [
          { kind: "purchase", amount: "15", date: "2024-03-01" },
          { kind: "payment", amount: "20", date: cycle.start },
          { kind: "purchase", amount: "5", date: cycle.start },
        ],
      },
      "en"
    ).result
  ).toEqual({
    days: 2,
    interest: 1n,
    closing: 1001n,
    average: 500n,
    rows: [
      { from: cycle.start, days: 1, balance: -500n },
      { from: "2024-03-01", days: 1, balance: 1000n },
    ],
  })
})
test("moves a payment, copies results and hides stale totals on invalid input", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const status = () => screen.getByRole("status").textContent
  edit(screen.getByLabelText(m.opening), "1,000")
  expect(status()).toContain("1,000.00")
  edit(screen.getByLabelText(m.opening), "")
  click(m.example)

  expect(status()).toContain("11.59")
  edit(screen.getAllByLabelText(m.date)[0]!, "2026-04-06")
  expect(status()).toContain("10.60")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("2026-04-06 | 15 | 600.00")
    )
  )
  edit(screen.getByLabelText(m.end), "2026-04-20")
  expect(screen.getByRole("alert").textContent).toBe(m.dateError)
  expect(screen.queryByRole("table")).toBeNull()
  edit(screen.getByLabelText(m.start), "2026-04-21")
  expect(screen.getByRole("alert").textContent).toBe(m.rangeError)
  click(m.clear)
  edit(screen.getByLabelText(m.opening), "-2")
  expect(screen.getByText(m.openingError)).toBeTruthy()
  edit(screen.getByLabelText(m.opening), "10")
  edit(screen.getByLabelText(m.apr), "101")
  expect(screen.getByText(m.rateError)).toBeTruthy()
  edit(screen.getByLabelText(m.apr), "18")
  edit(screen.getByRole("combobox"), "360")
  click(m.addPurchase)
  expect(screen.getByText(m.amountError)).toBeTruthy()
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  )
  edit(screen.getByLabelText(m.amount), "0")
  expect(screen.getByText(m.amountError)).toBeTruthy()
  edit(screen.getByLabelText(m.amount), "10")
  click(m.addPayment)
  edit(screen.getAllByLabelText(m.amount)[1]!, "20")
  expect(status()).toContain("0.00")
  click(m.remove + " " + m.purchase + " 1")
  expect(status()).toContain("-10.00")
  click(m.remove + " " + m.payment + " 1")
  expect(status()).toContain("10.00")
})
test("isolates date ranges and credits in right-to-left clipboard text", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getAllByLabelText(m.amount)[0]!, {
    target: { value: "1200" },
  })
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u20662026-04-01 – 2026-04-30\u2069")
    )
  )
  expect(writeText.mock.calls[0]![0]).toContain(
    "\u2066\u2066From\u2069 | \u2066Days\u2069 | \u2066Balance\u2069\u2069"
  )
  expect(writeText.mock.calls[0]![0].replaceAll("\u200e", "")).toContain(
    "\u20662026-04-11 | 10 | -200.00\u2069"
  )
})
