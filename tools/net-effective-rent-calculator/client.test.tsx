import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/rent"

afterEach(cleanup)
function calc(
  patch: Partial<typeof example> = {},
  reverse = false,
  lang = "en"
) {
  return calculate(
    { ...example, ...patch },
    reverse ? "average" : "regular",
    lang
  )
}
test("charges fees across the whole lease even during free months", () => {
  const fees = { monthly: "50", upfront: "300" }
  const expected = {
    regular: "2,400.00",
    average: "2,150.00",
    rent: "25,800.00",
    feeTotal: "900.00",
    savings: "3,000.00",
    total: "26,700.00",
    all: "2,225.00",
  }
  expect(calc(fees).result).toEqual(expected)
  expect(calc({ ...fees, amount: "2150" }, true).result).toEqual(expected)
})
test("keeps fractional months and rounds only the final amounts", () => {
  expect(
    calc({ amount: "1", term: "3", free: "0.6", credit: "0.02" }, true).result
      ?.savings
  ).toBe("0.78")
  expect(
    calc(
      { amount: "19,99", term: "2", free: "０，５", credit: "" },
      false,
      "de"
    ).result
  ).toMatchObject({ rent: "29,99", average: "14,99", savings: "10,00" })
  expect(calc({ term: "1", free: "", amount: "600" }).result?.average).toBe(
    "0.00"
  )
  expect(
    calc({ amount: "1", term: "4", free: "1", credit: "" }, true).result
  ).toMatchObject({ regular: "1.33", total: "4.00" })
})
test("distinguishes incomplete offers, bad terms and impossible discounts", () => {
  expect(calc({ term: "" })).toEqual({ errors: {} })
  expect(calc({ amount: "" })).toEqual({ errors: {} })
  expect(
    calc({
      term: "1.1",
      free: "-1",
      monthly: "2.009",
      credit: "1000000001",
      upfront: "oops",
    }).errors
  ).toEqual({
    term: "termError",
    free: "freeError",
    monthly: "amountError",
    credit: "amountError",
    upfront: "amountError",
  })
  for (const term of ["0", "601"])
    expect(calc({ term }).errors.term).toBe("termError")
  expect(calc({ free: "12" }).errors.free).toBe("freeError")
  expect(calc({ credit: "26400.01" }).errors.credit).toBe("creditError")
})
test("updates the known rent, hides stale results and resets the offer", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.average))
  fireEvent.change(screen.getByLabelText(m.average), {
    target: { value: "2150" },
  })
  expect(screen.getByText(m.reverse, { exact: false })).toBeTruthy()
  expect(screen.getByText("2,400.00")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.free), { target: { value: "12" } })
  expect(screen.getByRole("alert").textContent).toBe(m.freeError)
  expect((button(m.copy) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.click(button(m.reset))
  expect(screen.getByText("2,400.00")).toBeTruthy()
  expect(screen.getByLabelText(m.regular)).toBeTruthy()
})
test("reuses a displayed rent in reverse and checks grouping against the locale", () => {
  for (const file of Object.keys(import.meta.glob("./messages/*.json"))) {
    const lang = file.split("/").pop()!.split(".")[0]!
    const { regular, average } = calc({}, false, lang).result!
    expect(calc({ amount: average }, true, lang).result?.regular).toBe(regular)
  }
  expect(calc({ amount: "2,15,0" }).errors.amount).toBe("amountError")
  expect(calc({ amount: "2.15.0" }, true, "de").errors.amount).toBe(
    "amountError"
  )
})
test("shows a single shared fee error and only prompts for missing data on an incomplete offer", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.regular), { target: { value: "" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  for (const label of [m.monthly, m.upfront])
    fireEvent.change(screen.getByLabelText(label), { target: { value: "-2" } })
  expect(screen.queryByText(m.empty)).toBeNull()
  const alert = screen.getByRole("alert")
  expect(alert.textContent).toBe(m.amountError)
  for (const label of [m.monthly, m.upfront])
    expect(screen.getByLabelText(label).getAttribute("aria-describedby")).toBe(
      alert.id
    )
})
