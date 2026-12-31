import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { calculate, example } from "./core/vesting"
import Calculator from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function schedule(patch: Partial<typeof example> = {}) {
  return calculate({ ...example, ...patch }, "en").plan!
}
it("includes the cliff date, returns to the original day and reconciles the final grant", () => {
  const plan = schedule()
  expect(schedule({ units: "４，８００" }).vested).toBe(1500)
  expect(plan.rows).toHaveLength(37)
  expect(plan.vested).toBe(1500)
  expect(plan.remaining).toBe(3300)
  expect(plan.next).toEqual({ date: "2026-05-31", amount: 100, total: 1600 })
  expect(plan.rows.slice(0, 3)).toEqual([
    { date: "2026-01-31", amount: 1200, total: 1200 },
    { date: "2026-02-28", amount: 100, total: 1300 },
    { date: "2026-03-31", amount: 100, total: 1400 },
  ])
  expect(schedule({ asOf: "2026-01-30" }).vested).toBe(0)
  expect(schedule({ asOf: "2026-01-31" }).vested).toBe(1200)
  expect(schedule({ cliff: "48", asOf: "2030-01-01" })).toMatchObject({
    vested: 4800,
    next: undefined,
  })
})
it("skips zero installments and caps the last interval at the term", () => {
  expect(
    schedule({
      start: "2024-02-29",
      cliff: "0",
      term: "16",
      units: "7",
      frequency: "annually",
    }).rows
  ).toEqual([
    { date: "2025-02-28", amount: 5, total: 5 },
    { date: "2025-06-29", amount: 2, total: 7 },
  ])
  expect(
    schedule({ term: "2", units: "1", cliff: "0", frequency: "quarterly" }).rows
  ).toEqual([{ date: "2025-03-31", amount: 1, total: 1 }])
  expect(schedule({ units: "1" }).rows).toEqual([
    { date: "2029-01-31", amount: 1, total: 1 },
  ])
  expect(calculate({ ...example, units: "٤٨٠٠" }, "ar").plan?.vested).toBe(1500)
})
it("rejects invalid dates, out of range grants and impossible schedules", () => {
  for (const patch of [
    { units: "0" },
    { units: "1000000001" },
    { units: "-1" },
    { units: "1.000000000000000001" },
    { term: "121" },
    { cliff: "-1" },
    { cliff: "49" },
    { asOf: "" },
    { start: "2025-02-29" },
    { start: "9999-01-01" },
  ]) {
    expect(schedule(patch)).toBeUndefined()
  }
})
it("updates the schedule, handles export errors and downloads all events", async () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.example)
  expect(screen.getByRole("status").textContent).toContain("1,500")
  change(m.cliff, "49")
  screen.getByRole("alert")
  expect(screen.queryByText(m.hint)).toBeNull()
  change(m.cliff, "12")
  change(m.frequency, "quarterly")
  change(m.asOf, "2029-01-31")
  screen.getByText(m.complete)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error()
  })
  click(m.csv)
  screen.getByText(m.failed)
  click(m.csv)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("vesting-schedule.csv")
  const rows = (await blob.text()).trim().split("\r\n")
  expect(rows).toHaveLength(14)
  expect(rows[1]).toBe("2026-01-31,1200,1200")
  expect(rows.at(-1)).toBe("2029-01-31,300,4800")
  click(m.reset)
  screen.getByText(m.hint)
})

it("accepts copied examples with localized spacing and checks the group sizes", () => {
  for (const lang of ["fr", "no", "pl", "ru", "sv"]) {
    for (const space of [" ", "\u00a0", "\u202f"]) {
      expect(
        calculate({ ...example, units: "4" + space + "800" }, lang).plan?.vested
      ).toBe(1500)
      expect(
        calculate(
          { ...example, units: ["1", "000", "000", "000"].join(space) },
          lang
        ).plan?.units
      ).toBe(1_000_000_000)
    }
    expect(calculate({ ...example, units: "48 00" }, lang).errors.units).toBe(
      "unitError"
    )
  }
  expect(schedule({ asOf: " 2026-01-31 " }).vested).toBe(1200)
  expect(schedule({ units: "0".repeat(5000) + "1" })).toBeUndefined()
})
