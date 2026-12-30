import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import { calculate, blank } from "./core/capm"
import m from "./messages/en.json"

afterEach(cleanup)

it("converts current rates both ways, even before beta is entered", () => {
  render(<Client lang="de" messages={m} />)
  const fields = () => screen.getAllByRole<HTMLInputElement>("textbox")
  const change = (i: number, value: string) =>
    fireEvent.change(fields()[i]!, { target: { value } })
  const select = (name: string) =>
    fireEvent.click(screen.getByRole("radio", { name }))
  change(0, "4 %")
  change(2, "11,5%")
  select(m.premium)
  expect(fields()[2]!.value).toBe("7,5")
  change(1, "1,2")
  screen.getByText(/13\s*%/)
  change(2, "−2,5")
  select(m.market)
  expect(fields()[2]!.value).toBe("1,5")
  expect(screen.getAllByRole("definition")[0]!.textContent).toMatch(/^1\s*%$/)
  change(0, "0,00000000000001")
  change(2, "9999999999999999")
  select(m.premium)
  expect(fields()[2]!.value).toBe("")
  select(m.market)
  expect(fields()[2]!.value).toBe("9999999999999999")
})

it("accepts a single percent sign only for rates", () => {
  const input = { ...blank, riskFree: "%4", beta: "1.2", market: "９％" }
  expect(calculate(input, "market", "en").result?.cost.toFixed()).toBe("10")
  expect(
    calculate({ ...input, riskFree: "%4%", beta: "120%" }, "market", "en")
      .errors
  ).toEqual(["riskFree", "beta"])
})
