import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate } from "./core/price"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = {
  budget: "2000",
  down: "60000",
  rate: "6",
  years: "30",
  tax: "1.2",
  fees: "200",
}
const solve = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("taxes the purchase price and charges interest only on the loan", () => {
  const { result, comparison } = solve()
  expect(result).toEqual({
    price: "308,731.14",
    down: "60,000.00",
    loan: "248,731.14",
    payment: "1,491.27",
    monthlyTax: "308.73",
    fees: "200.00",
  })
  expect(comparison).toEqual([
    { rate: "5%", price: "333,231.92" },
    { rate: "7%", price: "287,361.07" },
  ])
})
test("keeps exact zero interest limits and omits negative scenarios", () => {
  const { result, comparison } = solve({ rate: "0", tax: "", fees: "" })
  expect(result?.price).toBe("780,000.00")
  expect(comparison).toHaveLength(1)
  expect(
    solve({
      budget: "1000000000000",
      down: "0",
      rate: "0",
      years: "50",
      tax: "",
      fees: "",
    }).result?.price
  ).toBe("600,000,000,000,000.00")
})
test("stays within the budget when both items round up by half a cent", () => {
  expect(
    solve({ budget: "0.01", down: "4.94", rate: "0", years: "1", fees: "" })
      .result
  ).toMatchObject({
    price: "4.99",
    loan: "0.05",
    payment: "0.00",
    monthlyTax: "0.00",
  })
})
test("handles localized values and tiny interest rates", () => {
  expect(solve({ tax: "1,2" }, "de").result?.price).toBe("308.731,14")
  expect(
    solve({ rate: "٠٫٠٠٠١", tax: "١٫٢", years: "٣٠" }, "ar").result
  ).toBeTruthy()
  expect(solve({ years: "３๐" }).result?.price).toBe("308,731.14")
  expect(solve({ rate: "100" }).comparison).toHaveLength(1)
})
test("checks budget, precision, ranges and missing values", () => {
  expect(solve({ budget: "260" }).errors.budget).toBe("noRoom")
  expect(solve({ fees: "9000" }).errors.budget).toBe("noRoom")
  expect(
    solve({
      budget: "1e6",
      down: "-1",
      rate: "100.01",
      years: "51",
      fees: "x",
      tax: "1.00001",
    }).errors
  ).toEqual({
    budget: "invalid",
    down: "amountError",
    rate: "rateError",
    years: "termError",
    fees: "invalid",
    tax: "rateError",
  })
  expect(solve({ years: "0", rate: "-1", down: "1.005" }).result).toBeNull()
  expect(solve({ budget: "9999999999999", years: "1.5" }).result).toBeNull()
  for (const k of ["budget", "down", "rate", "years"])
    expect(solve({ [k]: "" }).result).toBeNull()
})
test("updates the price immediately and resets after clearing", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("308,731.14")
    )
  )
  fireEvent.change(screen.getByLabelText(m.fees), { target: { value: "2000" } })
  screen.getByRole("alert")
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.budget))
  click(m.example)
  screen.getByText("308,731.14")
})
test("hides comparison rates that leave no positive loan", () => {
  const input = { budget: "1", down: "999.96", rate: "0", fees: "" }
  expect(solve(input).result?.price).toBe("999.97")
  expect(solve(input).comparison).toEqual([])
  expect(solve({ ...input, rate: "1" }).errors.budget).toBe("noRoom")
  render(<Client lang="en" messages={m} />)
  for (const [key, value] of Object.entries(input)) {
    fireEvent.change(screen.getByLabelText(m[key as keyof typeof input]), {
      target: { value },
    })
  }
  expect(screen.queryByText(m.comparison)).toBeNull()
  expect(screen.getByLabelText(m.price).textContent).toBe("999.97")
})
