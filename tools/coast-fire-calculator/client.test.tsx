import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, it, expect } from "vitest"
import Client from "./client"
import { calculate, type Inputs } from "./core/coast"
import m from "./messages/en.json"

afterEach(cleanup)
const sample: Inputs = {
  years: "1",
  spending: "100",
  withdrawal: "100",
  saved: "1080",
  rate: "0",
  deposit: "10",
}
const solve = (p: Partial<Inputs>) =>
  calculate({ ...sample, ...p }, "en").result

it("separates reaching the threshold today, at the last payment, or too late", () => {
  expect(solve({})).toEqual({
    target: "1,200",
    gap: "120",
    coast: "1,200",
    months: "last",
    projected: "1,080",
    full: "1,200",
  })
  expect(solve({ saved: "1079.99" })?.months).toBe("short")
  expect(solve({ deposit: "0", saved: "1200" })?.months).toBe("now")
  expect(solve({ deposit: "15" })?.months).toBe(8)
  expect(solve({ deposit: "0", rate: "-10%" })?.coast).toBe("1,333.34")
  expect(solve({ deposit: "0", rate: "20", saved: "1000" })?.months).toBe("now")
  expect(
    solve({
      rate: "5",
      years: "20",
      withdrawal: "4",
      spending: "3000",
      saved: "300000",
      deposit: "1000",
    })
  ).toMatchObject({ months: 43, coast: "339,200.54", projected: "795,989.31" })
})
it("reads localized amounts and validates limits", () => {
  expect(calculate({ ...sample, years: "๑" }, "th").result?.months).toBe("last")
  expect(
    calculate({ ...sample, saved: "１．２００，００", rate: "−1,5" }, "de")
      .result?.projected
  ).toBe("1.182")
  for (const change of [
    { years: "" },
    { years: "0" },
    { years: "81" },
    { years: "1.1" },
    { spending: "0" },
    { deposit: "-1" },
    { saved: "9".repeat(40) },
    { rate: "-11" },
    { withdrawal: "0" },
    { rate: "x" },
    { saved: "1.2345" },
  ])
    expect(solve(change)).toBeUndefined()
})
it("loads a plan, updates the horizon and clears back to the starting assumptions", () => {
  render(<Client lang="en" messages={m} />)
  const change = (key: keyof Inputs, value: string) =>
    fireEvent.change(screen.getByLabelText(m[key]), { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("339,200.54")).toBeTruthy()
  change("spending", "100")
  expect(screen.getByText(m.now)).toBeTruthy()
  change("saved", "18000")
  change("rate", "0")
  expect(screen.getByText(/1 year$/)).toBeTruthy()
  change("deposit", "1050")
  expect(screen.getByText(/1 year$/)).toBeTruthy()
  change("saved", "19000")
  expect(screen.getByText(/11 months/)).toBeTruthy()
  change("years", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.yearsError)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.spending))
  expect(screen.getByText(m.empty)).toBeTruthy()
  cleanup()
  render(<Client lang="ar" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.coast)).toBeTruthy()
})

it("keeps displayed balances on the correct side of the goal at sub-cent boundaries", () => {
  expect(
    solve({ saved: "13326.67", rate: "0.05", withdrawal: "9", deposit: "0" })
  ).toMatchObject({
    months: "now",
    target: "13,333.34",
    projected: "13,333.34",
    full: "13,333.34",
  })
  expect(solve({ saved: "1199.88", rate: "0.01", deposit: "0" })).toMatchObject(
    {
      months: "short",
      target: "1,200",
      projected: "1,199.99",
      full: "1,199.99",
    }
  )
})

it.each(["ru", "pl", "sv", "no", "fr"])(
  "reads spaced amounts from the %s guide",
  (lang) => {
    const input = {
      ...sample,
      years: "20",
      spending: "3 000",
      saved: "339 200,54",
      deposit: "1 000",
      rate: "5",
      withdrawal: "4",
    }
    expect(calculate(input, lang).result?.months).toBe("now")
    expect(
      calculate({ ...input, saved: "33 9200,54" }, lang).errors.saved
    ).toBe("amountError")
  }
)
