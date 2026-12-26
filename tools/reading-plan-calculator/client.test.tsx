import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { toISODate } from "@workspace/calendar-date"
import { plan, initial, defaults } from "./plan"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const book = {
  first: "41",
  last: "102",
  start: "2024-03-08",
  end: "2024-03-13",
  days: [1, 2, 3, 4, 5],
}
function run(changes: Partial<typeof book> = {}, lang = "en") {
  return plan({ ...book, ...changes }, lang)
}
test("assigns whole pages on both sides of a weekend and DST change", () => {
  const result = run().result!
  expect(result.daily).toBe("15–16")
  expect(result.rows.map((r) => [toISODate(r.date), r.pages, r.count])).toEqual(
    [
      ["2024-03-08", "41–56", 16],
      ["2024-03-11", "57–72", 16],
      ["2024-03-12", "73–87", 15],
      ["2024-03-13", "88–102", 15],
    ]
  )
  expect(run({ last: "100" }).result?.daily).toBe("15")
})
test("can start and finish on leap day or finish before the deadline", () => {
  expect(
    run({ start: "2024-02-29", end: "2024-02-29" }).result?.rows[0]?.pages
  ).toBe("41–102")
  expect(run({ last: "42" }).result?.rows.map((r) => r.pages)).toEqual([
    "41",
    "42",
  ])
  expect(run({ first: "١٠٢" }, "ar").result?.daily).toBe("1")
  expect(run({ last: "１０２" }, "ja").result?.pages).toBe(62)
})
test("starts locally and includes 14 dates across new year", () => {
  const inputs = defaults(new Date(2025, 11, 26, 23, 30))
  expect(inputs.start).toBe("2025-12-26")
  expect(inputs.end).toBe("2026-01-08")
  expect(plan(inputs, "en").result?.rows).toHaveLength(14)
})
test("rejects impossible schedules and distinguishes incomplete inputs", () => {
  expect(plan(initial, "en")).toEqual({})
  expect(run({ first: "" })).toEqual({})
  for (const last of ["0", "1.2", "1000000", "-1", "1e4"])
    expect(run({ last }).error).toBe("pageError")
  expect(run({ last: "40" }).error).toBe("orderError")
  expect(run({ end: "2024-03-07" }).error).toBe("dateError")
  expect(run({ end: "2036-01-01" }).error).toBe("dateError")
  expect(run({ start: "2024-02-30" }).error).toBe("dateBounds")
  expect(run({ days: [] }).error).toBe("daysError")
  expect(run({ start: "2024-03-09", end: "2024-03-10" }).error).toBe(
    "daysError"
  )
})
test("copies all selected dates, hides stale output and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const set = (key: "first" | "last" | "start" | "end", value: string) =>
    fireEvent.change(screen.getByLabelText(m[key]), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  for (const key of ["first", "last", "start", "end"] as const)
    set(key, book[key])
  click("Saturday")
  click("Sunday")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]?.[0].split("\n")).toEqual([
    "Date\tPages to read\tPages",
    "2024-03-08\t41–56\t16",
    "2024-03-11\t57–72\t16",
    "2024-03-12\t73–87\t15",
    "2024-03-13\t88–102\t15",
  ])
  set("last", "1")
  expect(screen.getByRole("alert").textContent).toBe(m.orderError)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.reset)
  expect(screen.getAllByRole("row")).toHaveLength(15)
})

test("invalid dates flag only the affected endpoint", () => {
  expect(run({ start: "10000-01-01" })).toEqual({
    error: "dateBounds",
    start: true,
    end: false,
  })
  expect(run({ end: "10000-01-01" })).toEqual({
    error: "dateBounds",
    start: false,
    end: true,
  })
  render(<Calculator lang="en" messages={m} />)
  const start = screen.getByLabelText(m.start)
  const end = screen.getByLabelText(m.end)
  fireEvent.change(start, { target: { value: "9999-12-31" } })
  expect(start.getAttribute("aria-invalid")).toBe("false")
  expect(end.getAttribute("aria-invalid")).toBe("true")
})
