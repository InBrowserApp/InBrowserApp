import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./sale"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("subtracts gross-price commission and each fixed deduction exactly once", () => {
  const r = run().result!
  expect(r.net?.toString()).toBe("136000")
  expect(r.fee.toString()).toBe("16000")
  expect(r.total.toString()).toBe("264000")
  expect(r.minimum?.toString()).toBe("414583.34")
})
test("a reverse quote uses the least two-decimal price covering the target", () => {
  const r = run({ price: "" }).result!
  expect(r.net).toBeUndefined()
  expect(r.minimum?.minus(r.total).gte(150000)).toBe(true)
  expect(
    run({ price: r.minimum!.minus(".01").toString() }).result?.net?.lt(150000)
  ).toBe(true)
  expect(
    run({ price: "", target: "", rate: "" }).result?.minimum?.toString()
  ).toBe("248000")
})
test("handles a debt-free sale, zero proceeds and negative equity", () => {
  expect(
    run({
      payoff: "",
      rate: "",
      credits: "",
      costs: "",
      target: "",
    }).result?.net?.toString()
  ).toBe("400000")
  expect(run({ price: "248000", rate: "0" }).result?.net?.isZero()).toBe(true)
  expect(run({ price: "200000" }).result?.net?.toString()).toBe("-56000")
})
test("parses local decimals, Arabic digits and fullwidth digits", () => {
  expect(run({ rate: "2,5" }, "fr").result?.net?.toString()).toBe("142000")
  expect(run({ rate: "٢٫٥" }, "ar").result?.fee.toString()).toBe("10000")
  expect(run({ rate: "２．５" }, "ja").result?.fee.toString()).toBe("10000")
})
test("rejects impossible prices and rates without silently dropping charges", () => {
  for (const rate of ["100", "-0.1", "101"]) {
    expect(run({ rate }).errors.rate).toBe("rateError")
    expect(run({ rate }).result).toBeUndefined()
  }
  expect(
    run({ price: "0", payoff: "-1", costs: "1e3", credits: "2".repeat(19) })
      .errors
  ).toEqual({
    price: "positive",
    payoff: "nonnegative",
    costs: "number",
    credits: "tooLong",
  })
  const r = run({ target: "-1" }).result!
  expect(r.minimum).toBeUndefined()
  expect(r.net?.toString()).toBe("136000")
})
test("copies cash needed instead of a negative payout, then clears the summary", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("414,583.34")).toBeDefined()
  fireEvent.change(screen.getByLabelText(m.price), {
    target: { value: "200000" },
  })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Cash needed to close: 56,000")
  )
  fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "100" } })
  expect(screen.queryByText("56,000")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
})

test("keeps half-cent commission and proceeds consistent on screen and in the clipboard", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.change(screen.getByLabelText(m.price), {
    target: { value: "400000.10" },
  })
  fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "5" } })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  for (const amount of ["20,000.005", "268,000.005", "132,000.095"]) {
    expect(screen.getByText(amount)).toBeDefined()
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining(amount))
  }
})
