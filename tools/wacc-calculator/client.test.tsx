import { afterEach, test, expect, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, type Values } from "./core/wacc"
import WaccCalculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const example = { equity: "60", debt: "40", re: "10", rd: "5", tax: "25" }
function run(values: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...values }, lang)
}
test("weights both sources and applies the tax benefit only to debt", () => {
  expect(run().result).toEqual({
    annual: "7.5%",
    equityWeight: "60%",
    debtWeight: "40%",
    afterTax: "3.75%",
    weightedEquity: "6%",
    weightedDebt: "1.5%",
    share: 0.6,
  })
  expect(run({ equity: "60000000", debt: "40000000" }).result).toEqual(
    run().result
  )
  expect(run({ tax: "100" }).result?.annual).toBe("6%")
  expect(run({ tax: "0" }).result?.annual).toBe("8%")
})
test("rounds only the final sum even when both contributions are halfway", () => {
  const x = run({
    equity: "1",
    debt: "1",
    re: "1.0001",
    rd: "1.0001",
    tax: "0",
  }).result!
  expect(x.weightedEquity).toBe("0.5001%")
  expect(x.weightedDebt).toBe("0.5001%")
  expect(x.annual).toBe("1.0001%")
})
test("ignores inactive inputs and checks totals and individual limits", () => {
  expect(run({ equity: "0", re: "" }).result?.annual).toBe("3.75%")
  expect(run({ debt: "0", rd: "-5", tax: "" }).result).toMatchObject({
    annual: "10%",
    afterTax: null,
  })
  expect(run({ debt: "0", equity: "0" }).errors.debt).toBe("zero")
  expect(
    run({
      debt: "-1",
      equity: "1e12",
      re: "1001",
      rd: "1.12345",
      tax: "100.0001",
    }).errors
  ).toEqual({
    equity: "valueError",
    debt: "valueError",
    re: "rateError",
    rd: "rateError",
    tax: "taxError",
  })
  for (const k of Object.keys(example))
    expect(run({ [k]: "" }).result).toBeNull()
})
test("supports local decimals and full-width input while rejecting grouped amounts", () => {
  expect(run({ debt: "４０", rd: "５．０" }, "ja").result?.annual).toBe("7.5%")
  expect(run({ re: "10,5" }, "de").result?.annual).toContain("7,8")
  expect(run({ debt: "4,000" }).result).toBeNull()
})
test("updates results, hides unused costs, recovers after errors and restores the example", () => {
  render(<WaccCalculator lang="en" messages={m} />)
  const field = (key: keyof Values) =>
    screen.getByLabelText<HTMLInputElement>(m[key])
  const change = (key: keyof Values, value: string) =>
    fireEvent.change(field(key), { target: { value } })
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  screen.getByText("7.5%")
  change("rd", "x")
  screen.getByRole("alert")
  expect(copy().disabled).toBe(true)
  change("debt", "0")
  expect(field("rd").disabled).toBe(true)
  expect(field("tax").value).toBe("")
  expect(screen.queryByText(m.afterTax)).toBeNull()
  expect(copy().disabled).toBe(false)
  change("debt", "40")
  expect(field("rd").value).toBe("x")
  expect(field("tax").value).toBe("25")
  expect(copy().disabled).toBe(true)
  change("debt", "0")
  change("equity", "0")
  screen.getByText(m.zero)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.prompt)
  expect(document.activeElement).toBe(field("equity"))
  fireEvent.click(screen.getByText(m.example))
  expect(field("tax").value).toBe("25")
  screen.getByText("7.5%")
})
test("copies isolated RTL values and skips debt assumptions for an all-equity firm", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<WaccCalculator lang="he" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.debt), { target: { value: "0" } })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  const [text] = writeText.mock.calls[0]!
  expect(text).toContain("\u206610%\u2069")
  expect(text).not.toContain(m.rd)
  expect(text).not.toContain(m.tax)
  expect(text).not.toContain(m.afterTax)
})

test("keeps displayed weights complementary at a rounding tie", () => {
  expect(run({ equity: "1", debt: "127" }).result).toMatchObject({
    equityWeight: "0.7813%",
    debtWeight: "99.2187%",
    annual: "3.7988%",
  })
})
