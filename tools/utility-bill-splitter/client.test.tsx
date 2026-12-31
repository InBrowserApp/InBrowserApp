import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { expect, test, afterEach, vi } from "vitest"
import { split, dateError, readAmount } from "./core/split"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("splits each day among its residents before rounding", () => {
  const bill = { start: "2024-02-28", end: "2024-03-02" }
  const leap = { start: "2024-02-29", end: "2024-02-29" }
  expect(split(1200n, bill, [bill, leap])).toEqual({
    shares: [1050n, 150n, 0n],
    days: 4,
    vacant: 0,
    counts: [4, 1],
  })
  expect(split(100n, leap, [leap, leap, leap]).shares).toEqual([
    34n,
    33n,
    33n,
    0n,
  ])
  expect(dateError({ ...bill, start: "2023-02-29" })).toBe("missing")
  expect(readAmount("١٢٫٣٤", "ar")).toBe(1234n)
  expect(readAmount("１．２３４，５０", "de")).toBe(123450n)
  expect(readAmount("0.001", "en")).toBeNull()
})
test("copies a move-in, separates uncovered days, and keeps totals aligned when removing people", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const status = () => screen.getByRole("status").textContent
  click(m.example)
  expect(status()).toContain("90.00")
  expect(status()).toContain("30.00")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        "Sam | 2026-04-16 – 2026-04-30 | Days · 15 | 30.00"
      )
    )
  )
  edit(screen.getAllByLabelText(m.from)[0]!, "2026-04-06")
  expect(status()).toContain(m.gap)
  expect(status()).toContain("20.00")
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByPlaceholderText("Person 3"))
  )
  expect(status()).not.toContain(m.gap)
  edit(screen.getByPlaceholderText("Person 3"), "Casey")
  expect(status()).toContain("Casey")
  click("Remove · Person 2")
  expect(status()).not.toContain("Sam")
  click(m.clear)
  expect(status()).toBe(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.total))
})
test("rejects reversed dates, missing dates and stays outside the bill without stale results", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const total = screen.getByLabelText(m.total)
  edit(total, "-1")
  screen.getByText(m.moneyError)
  edit(total, "100")
  edit(screen.getByLabelText(m.start), "2025-01-01")
  edit(screen.getByLabelText(m.end), "2025-01-31")
  expect(screen.getByRole("status").textContent).toContain("50.00")
  const start = screen.getAllByLabelText(m.from)[0]!
  edit(start, "2024-12-31")
  screen.getByText(m.rangeError)
  edit(start, "")
  screen.getByText(m.missing)
  edit(screen.getByLabelText(m.end), "2024-12-31")
  screen.getByText(m.orderError)
  expect(screen.queryByText(m.copy)).toBeNull()
})
