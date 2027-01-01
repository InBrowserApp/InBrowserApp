import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/buyout"

afterEach(cleanup)
const base = {
  price: "100",
  value: "90",
  tax: "",
  fees: "",
  disposition: "",
  mileage: "",
  wear: "",
}
test("compares the car retained with costs avoided, down to the cent", () => {
  expect(calculate(base, "en").result).toEqual({
    outcome: "behind",
    amount: "10.00",
    buyCash: "100.00",
    returnCash: "0.00",
    equity: "-10.00",
    threshold: "100.00",
    negative: false,
  })
  expect(
    calculate(
      {
        ...base,
        price: "１００．０１",
        tax: "0.03",
        fees: "0.06",
        wear: "10.10",
      },
      "ja"
    ).result?.outcome
  ).toBe("tie")
  expect(
    calculate({ ...base, value: "٠", mileage: "١٠١" }, "ar").result?.negative
  ).toBe(true)
  expect(
    calculate({ ...base, price: "100,01", wear: "10,02" }, "de").result?.amount
  ).toBe("0,01")
})
test("requires the quote and value and never ignores an invalid optional amount", () => {
  expect(calculate({ ...base, value: "" }, "en").result).toBeNull()
  expect(calculate({ ...base, price: "0" }, "en").errors.price).toBe("positive")
  expect(calculate({ ...base, price: "18,000" }, "de").errors.price).toBe(
    "invalid"
  )
  for (const tax of [
    "abc",
    "1e3",
    "-3",
    "1,000",
    "0.001",
    "18.000",
    "1000000000001",
    "1".repeat(40),
  ]) {
    const { errors, result } = calculate({ ...base, tax }, "en")
    expect(errors.tax).toBe("invalid")
    expect(result).toBeNull()
  }
})
test("loads and edits the example, handles invalid fees and clears all inputs", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect((button(m.copy) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(screen.getByText(m.ahead)).toBeTruthy()
  for (const amount of [
    "19,500.00",
    "900.00",
    "-500.00",
    "400.00",
    "18,600.00",
  ])
    expect(screen.getByText(amount)).toBeTruthy()
  edit(m.wear, "")
  expect(screen.getByText("300.00")).toBeTruthy()
  edit(m.wear, "100")
  edit(m.value, "18600")
  expect(screen.getByText(m.tie)).toBeTruthy()
  edit(m.wear, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("19,500.00")).toBeNull()
  edit(m.wear, "20000")
  expect(screen.getByText(m.below)).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  expect(screen.getByText(m.empty)).toBeTruthy()
  cleanup()
  render(<Client lang="he" messages={m} />)
  fireEvent.click(button(m.example))
  expect(screen.getByText(m.ahead)).toBeTruthy()
})
