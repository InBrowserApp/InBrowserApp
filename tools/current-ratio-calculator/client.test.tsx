import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, blank, example, type Values } from "./core/liquidity"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(p: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...p }, lang)
}
test("compares two snapshots of coverage from a single balance sheet", () => {
  expect(solve().result).toEqual({
    current: "1.5×",
    quick: "0.75×",
    capital: "50,000",
    liquid: "75,000",
    direction: "above",
  })
  expect(solve({ assets: "75000" }).result).toMatchObject({
    current: "0.75×",
    capital: "-25,000",
    direction: "below",
  })
  expect(solve({ assets: "100000" }).result?.direction).toBe("equal")
})
test("distinguishes missing components from explicit zero", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(solve({ due: "" }).result?.quick).toBeUndefined()
  expect(solve({ assets: "0", cash: "0", due: "0" }).result).toMatchObject({
    quick: "0×",
    current: "0×",
    liquid: "0",
  })
  expect(solve({ debts: "-0" }).result).toMatchObject({
    current: undefined,
    quick: undefined,
    capital: "150,000",
  })
})
test("prevents double counting while retaining valid totals", () => {
  const r = solve({ cash: "120000" })
  expect(r.excess).toBe(true)
  expect(r.result).toMatchObject({
    current: "1.5×",
    quick: undefined,
    liquid: undefined,
  })
  expect(solve({ cash: "150001", due: "" }).excess).toBe(true)
  expect(solve({ assets: "0.3", cash: "0.1", due: "0.2" }).excess).toBe(false)
})
test("parses localized balance sheet amounts and rejects bad values", () => {
  expect(
    solve({ assets: "１５０．０００，２５", debts: "100.000,25" }, "de").result
      ?.capital
  ).toBe("50.000")
  expect(
    solve({ assets: "1e5", debts: "-1", cash: "abc", due: "1".repeat(16) })
      .invalid
  ).toEqual(["assets", "debts", "cash", "due"])
  expect(solve({ assets: "0,100" }).invalid).toEqual(["assets"])
  expect(solve({ cash: "_".repeat(49) }).invalid).toEqual(["cash"])
})
test("keeps the sign of tiny differences at the coverage threshold", () => {
  expect(solve({ assets: "99999.99" }).result).toMatchObject({
    current: "<1×",
    capital: "-0.01",
  })
  expect(
    solve({ assets: "100000.01", cash: "0.1", due: "0" }).result
  ).toMatchObject({ current: ">1×", quick: "<0.0001×" })
  expect(
    solve({ assets: "999999999999999", debts: "0.01" }).result?.capital
  ).toBe("999,999,999,999,998.99")
})
function edit(k: keyof Values, value: string) {
  fireEvent.change(screen.getByLabelText(m[k]), { target: { value } })
}
test("loads the example, rejects invalid details, copies and clears", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.prompt)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("0.75×")
  edit("cash", "120000")
  screen.getByText(m.excess)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  edit("cash", "-1")
  screen.getByText(m.error)
  edit("cash", "")
  screen.getByText(m.complete)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).not.toContain(m.quick)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.assets))
  edit("assets", "x")
  screen.getByRole("alert")
})
test("explains zero liabilities in RTL clipboard text", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  edit("debts", "0")
  screen.getByText(m.zero)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u2066150,000\u2069")
  expect(writeText.mock.calls[0]![0]).toContain(m.zero)
})

test("leaves unused optional fields unflagged", () => {
  render(<Client lang="en" messages={m} />)
  edit("assets", "100")
  edit("debts", "50")
  screen.getByText("2×")
  expect(screen.queryByText(m.complete)).toBeNull()
  edit("cash", "101")
  screen.getByText(m.excess)
  expect(screen.getByLabelText(m.cash).getAttribute("aria-invalid")).toBe(
    "true"
  )
  expect(screen.getByLabelText(m.due).getAttribute("aria-invalid")).toBe(
    "false"
  )
  edit("cash", "100")
  screen.getByText(m.complete)
})
