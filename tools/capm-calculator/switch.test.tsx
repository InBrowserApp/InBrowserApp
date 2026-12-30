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
  change(2, "")
  select(m.premium)
  expect(fields()[2]!.value).toBe("")
  expect(screen.getAllByRole("definition")[0]!.textContent).toBe("—")
  select(m.market)
  change(2, "9")
  select(m.premium)
  change(0, "")
  select(m.market)
  expect(fields()[2]!.value).toBe("")
  change(0, "6")
  expect(screen.getAllByRole("definition")[0]!.textContent).toBe("—")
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

it("clears stale results while typing and distinguishes a partial sign from an invalid rate", () => {
  render(<Client lang="he" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  const [risk, beta] = screen.getAllByRole<HTMLInputElement>("textbox")
  expect(document.activeElement).toBe(risk)
  const type = (value: string) => fireEvent.change(beta!, { target: { value } })
  fireEvent.focus(beta!)
  type("−")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.blur(beta!)
  screen.getByRole("alert")
  type("1".repeat(17))
  screen.getByRole("alert")
  type("1.12345678912345")
  fireEvent.change(risk!, { target: { value: "0.12345678912345" } })
  expect(screen.getAllByRole("definition")[0]!.textContent).toContain("≈")
  click(m.clear)
  expect(document.activeElement).toBe(risk)
  expect(beta!.value).toBe("")
})

it("keeps a missing risk-free rate from restoring a stale market return", () => {
  render(<Client lang="en" messages={m} />)
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const example = screen.getByRole<HTMLButtonElement>("button", {
    name: m.example,
  })
  change(2, "9")
  fireEvent.click(screen.getByRole("radio", { name: m.premium }))
  expect(example.disabled).toBe(false)
  fireEvent.click(example)
  change(0, "5")
  screen.getByText("11%")
  change(0, "")
  fireEvent.click(screen.getByRole("radio", { name: m.market }))
  change(0, "5")
  expect(screen.getAllByRole("definition")[0]!.textContent).toBe("—")
})
