import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { period, amounts, readRent } from "./core/rent"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("parses localized positive rent directly into cents", () => {
  expect(readRent("", "en")).toBeNull()
  expect(readRent("1,200.00", "en")).toBe(120000)
  expect(readRent("1.234,5", "de")).toBe(123450)
  expect(readRent("١٢٫٣٤", "ar")).toBe(1234)
  expect(readRent("999999999.99", "en")).toBe(99999999999)
  for (const value of [
    "0",
    "-1",
    "1e3",
    "1.001",
    "bad",
    "1000000000",
    "1".repeat(33),
  ])
    expect(readRent(value, "en")).toBeNaN()
})
test("counts both dates through leap days and rejects invalid periods", () => {
  expect(period("in", "2024-02-29", "")).toEqual({
    first: "2024-02-29",
    last: "2024-02-29",
    days: 1,
    total: 29,
  })
  expect(period("out", "2023-02-15", "")).toEqual({
    first: "2023-02-01",
    last: "2023-02-15",
    days: 15,
    total: 28,
  })
  expect(period("range", "2024-03-09", "2024-03-11")).toMatchObject({
    days: 3,
    total: 31,
  })
  expect(period("in", "9999-12-31", "")).toMatchObject({ days: 1, total: 31 })
  expect(period("in", "2023-02-29", "")).toBeNull()
  expect(period("range", "2024-02-01", "")).toBeNull()
  expect(period("range", "2024-02-02", "2024-02-01")).toBe("dates")
  expect(period("range", "2024-02-01", "2024-03-02")).toBe("dates")
})
test("rounds once at the end and charges the regular amount for full months", () => {
  expect(amounts(120000, 21, 30).map((x) => x.amount)).toEqual([
    840, 840, 828.49,
  ])
  expect(amounts(1, 15, 30)[0]?.amount).toBe(0.01)
  expect(amounts(50000, 29, 29).map((x) => x.amount)).toEqual([500, 500, 500])
  expect(amounts(100000, 10, 31)[0]?.amount).toBe(322.58)
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("copies the breakdown and clears stale results after edits", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  click(m.example)
  expect(screen.getByText("828.49")).toBeTruthy()
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Billable days: 21 of 30")
    )
  )
  click(m.out)
  edit(m.last, "2024-02-29")
  expect(screen.getByText(m.full)).toBeTruthy()
  click(m.range)
  edit(m.first, "2024-02-29")
  edit(m.last, "2024-03-01")
  expect(screen.getByText(m.dates)).toBeTruthy()
  edit(m.first, "2024-03-01")
  expect(screen.getByText("Billable days: 1 of 31")).toBeTruthy()
  edit(m.rent, "-1")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("keeps the billable endpoints when switching between all three modes", () => {
  render(<Tool lang="en" messages={m} />)
  click(m.example)
  click(m.out)
  edit(m.last, "2026-11-20")
  expect(screen.getByText("Billable days: 20 of 30")).toBeTruthy()
  click(m.range)
  expect(screen.getByText("Billable days: 11 of 30")).toBeTruthy()
  click(m.out)
  expect(screen.getByText("Billable days: 20 of 30")).toBeTruthy()
  edit(m.last, "2026-11-25")
  click(m.in)
  expect(screen.getByText("Billable days: 21 of 30")).toBeTruthy()
  click(m.range)
  expect(screen.getByText("Billable days: 16 of 30")).toBeTruthy()
})
