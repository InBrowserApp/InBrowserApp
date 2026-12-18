import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, methods, type Method } from "./core/asset"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function plan(
  cost: string,
  residual: string,
  years: string,
  method: Method = "straight",
  lang = "en"
) {
  return calculate({ cost, residual, years }, method, lang)
}
test("computes annual charges and stops at salvage value", () => {
  const expenses = (method: Method) =>
    plan("12000", "2000", "5", method).result!.rows.map((r) => r.expense)
  expect(expenses("straight")).toEqual(Array(5).fill(200000n))
  expect(expenses("double")).toEqual([480000n, 288000n, 172800n, 59200n, 0n])
  expect(expenses("sum")).toEqual([333333n, 266667n, 200000n, 133333n, 66667n])
  expect(
    plan("10000", "0", "5", "double").result!.rows.map((r) => r.expense)
  ).toEqual([400000n, 240000n, 144000n, 108000n, 108000n])
})
test("reconciles balances down to the last cent", () => {
  for (const method of methods) {
    for (const years of ["1", "2", "100"]) {
      for (const residual of ["0", "1.00", "1.01"]) {
        const result = plan("1.01", residual, years, method).result!
        let book = 101n
        for (const row of result.rows) {
          expect(row.expense).toBeGreaterThanOrEqual(0n)
          book -= row.expense
          expect(row.book).toBe(book)
          expect(row.accumulated).toBe(101n - book)
        }
        expect(book).toBe(BigInt(residual.replace(".", "")))
        expect(result.total).toBe(101n - book)
      }
    }
  }
})
test("handles localized decimals and rejects invalid or ambiguous entries", () => {
  expect(plan("+123456789012.34", "0", "1").result?.total).toBe(12345678901234n)
  expect(plan("12,40", "0,40", "3", "straight", "de").result?.total).toBe(1200n)
  expect(plan("١٢٫٤٠", "٠", "٢", "straight", "ar").result?.total).toBe(1240n)
  expect(plan("0", "1.003", "101").errors).toEqual({
    cost: "zero",
    residual: "amountError",
    years: "yearsError",
  })
  for (const value of [
    "1e5",
    "-1",
    "1,000",
    "9".repeat(33),
    "1000000000000",
    "1.123",
  ]) {
    expect(plan(value, "0", "1").errors.cost).toBe("amountError")
  }
  for (const value of ["0", "1.5", "abc"])
    expect(plan("10", "10", value).errors.years).toBe("yearsError")
  expect(plan("12", "", "").result).toBeNull()
})
test("copies a schedule, invalidates stale results and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByLabelText(m.double))
  expect(screen.getByRole("status").textContent).toContain("4,800.00")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain(m.switchHint)
  expect(writeText.mock.calls[0]![0]).toContain(
    "2\t2,880.00\t7,680.00\t4,320.00"
  )
  fireEvent.change(screen.getByLabelText(m.residual), {
    target: { value: "15000" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.tooHigh)
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByRole("status").textContent).toContain(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByRole("row")).toHaveLength(6)
})
