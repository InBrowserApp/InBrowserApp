import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import TipPoolCalculator from "./client"
import { splitTips } from "./core/pool"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function person(hours: string, points = "1") {
  return { name: "", hours, points }
}

test("preserves equivalent minute and decimal weights, including localized digits", () => {
  const people = [person("5:30"), person("٥٫٥"), person("２:４５", "२")]
  expect(splitTips("10", people, true, false).payouts).toEqual([
    334n,
    333n,
    333n,
  ])
  expect(splitTips("10.00", people, true, true).payouts).toEqual([4n, 3n, 3n])
  expect(splitTips("10.01", people, true, true).payouts).toBeNull()
})

test("apportions the last cent using exact remainders even at large input sizes", () => {
  const people = [
    person("999999999999.998", "999999999999.999"),
    person("999999999999.999", "999999999999.999"),
  ]
  expect(splitTips("999999999999.99", people, true, false).payouts).toEqual([
    49999999999999n,
    50000000000000n,
  ])
  expect(splitTips("0", people, false, false).payouts).toEqual([0n, 0n])
})

test("blocks incomplete or invalid rows without treating them as zero hours", () => {
  for (const duration of ["", "0:00", "-1", "0", "1:60", "1:2", "1.9999"]) {
    const result = splitTips(
      "10",
      [person("2"), person(duration)],
      false,
      false
    )
    expect(result.payouts).toBeNull()
    expect(result.rows[1]!.hoursError).toBe(Boolean(duration))
  }
})

test("shows payouts, switches methods, rejects bad amounts and copies the current breakdown", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TipPoolCalculator lang="en" messages={m} />)
  const click = (label: string) => fireEvent.click(screen.getByText(label))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  click(m.example)
  expect(screen.getByText("30.00")).toBeDefined()
  const jo = within(screen.getAllByRole("group")[2]!)
  change(jo.getByLabelText(m.points), "0")
  expect(screen.getByText(m.pointsError)).toBeDefined()
  click(m.weighted)
  expect(screen.getByText("77.14")).toBeDefined()
  change(screen.getByRole("combobox"), "whole")
  const pool = screen.getByLabelText(m.pool)
  change(pool, "10.01")
  expect(screen.getByText(m.wholeError)).toBeDefined()
  change(pool, "10")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "• Alex · 4\n• Sam · 3\n• Jo · 3\nTotal distributed · 10"
    )
  )
  click(m.clear)
  change(pool, "-1")
  expect(screen.getByText(m.amountError)).toBeDefined()
  change(pool, "3")
  click(m.add)
  const row = within(screen.getAllByRole("group")[2]!)
  await waitFor(() =>
    expect(document.activeElement).toBe(row.getByLabelText(m.name))
  )
  change(row.getByLabelText(m.name), "Pat")
  change(row.getByLabelText(m.hours), "12:99")
  expect(screen.getByText(m.timeError)).toBeDefined()
  click(m.weighted)
  fireEvent.click(row.getByRole("button", { name: "Remove Pat" }))
  fireEvent.click(screen.getByRole("button", { name: "Remove Person 2" }))
  change(screen.getByLabelText(m.hours), "1")
  expect(screen.getByText("3.00")).toBeDefined()
})

test("offers the example again after erasing edits and isolates payout text from name direction controls", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TipPoolCalculator lang="en" messages={m} />)
  const first = screen.getAllByLabelText(m.hours)[0]!
  fireEvent.change(first, { target: { value: "7" } })
  fireEvent.change(first, { target: { value: "" } })
  fireEvent.click(screen.getByText(m.example))
  const names = screen.getAllByLabelText(m.name)
  ;["Kim\u202e", "\u2066علي\u2069", "דנה\u200f"].forEach((value, i) =>
    fireEvent.change(names[i]!, { target: { value } })
  )
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "• Kim · 90.00\n• علي · 60.00\n• דנה · 30.00\nTotal distributed · 180.00"
    )
  )
})
