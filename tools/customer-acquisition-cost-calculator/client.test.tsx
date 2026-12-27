import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { calculate, example } from "./cac"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const run = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("uses cohort totals without rounding per-customer costs first", () => {
  expect(run()).toEqual({
    errors: {},
    cac: "200.00",
    profit: "40.00",
    months: "5",
  })
  expect(
    run({ spend: "1", customers: "3", mrr: "0.5", margin: "100%" })
  ).toMatchObject({ cac: "0.33", profit: "0.17", months: "2" })
  expect(run({ spend: "0.01", customers: "10000" }).cac).toBe("0.000001")
})
test("distinguishes no spend from no gross profit and no customers", () => {
  expect(run({ spend: "0", margin: "0" })).toMatchObject({
    cac: "0.00",
    profit: "0.00",
    months: "0",
  })
  expect(run({ mrr: "0" }).months).toBeNull()
  expect(run({ margin: "0" }).months).toBeNull()
  for (const customers of ["0", "-1", "1.25", "a", "1e2", "1".repeat(25)])
    expect(run({ customers })).toEqual({ errors: { customers: "countError" } })
  expect(run({ spend: "-1" })).toEqual({ errors: { spend: "amountError" } })
  expect(run({ customers: "" })).toEqual({ errors: {} })
})
test("retains CAC without optional inputs and handles localized amounts", () => {
  expect(run({ mrr: "", margin: "" })).toEqual({ errors: {}, cac: "200.00" })
  expect(run({ mrr: "-1", margin: "101" })).toEqual({
    errors: { mrr: "amountError", margin: "marginError" },
    cac: "200.00",
  })
  expect(run({ margin: "８０％", spend: "12.000,60" }, "de")).toMatchObject({
    cac: "200,01",
    months: "5",
  })
  expect(run({ customers: "٦٠", margin: "٨٠٪" }, "ar").errors).toEqual({})
})
test("copies results, clears stale optional values and reloads the example", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText(m.prompt)
  edit(m.spend, "10000")
  edit(m.customers, "50")
  click(m.copy)
  await vi.waitFor(() => expect(copy).toHaveBeenCalledWith(m.cac + " · 200.00"))
  click(m.clear)
  click(m.example)
  click(m.copy)
  await vi.waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      [m.cac + " · 200.00", m.profit + " · 40.00", m.months + " · 5"].join("\n")
    )
  )
  edit(m.margin, "0")
  screen.getByText(m.none)
  edit(m.margin, "102")
  screen.getByText(m.marginError)
  screen.getByText(m.more)
  expect(screen.queryByText(m.none)).toBeNull()
  screen.getByText("200.00")
  edit(m.customers, "0")
  screen.getByText(m.countError)
  expect(screen.queryByText("200.00")).toBeNull()
  click(m.clear)
  screen.getByText(m.prompt)
  click(m.example)
  screen.getByText("40.00")
})
