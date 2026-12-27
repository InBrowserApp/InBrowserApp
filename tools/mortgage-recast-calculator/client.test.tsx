import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import MortgageRecastCalculator from "./client"
import { calculate } from "./core/recast"
import m from "./messages/en.json"

const loan = {
  amount: "250000",
  rate: "6",
  months: "240",
  lump: "50000",
  fee: "250",
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("compares the same principal reduction with and without recasting", () => {
  const { result } = calculate(loan, "en")
  expect(result).toEqual({
    balance: "200,000.00",
    relief: "358.22",
    current: {
      monthly: "1,791.08",
      duration: "240",
      interest: "179,858.16",
      saved: "0.00",
    },
    recast: {
      monthly: "1,432.86",
      duration: "240",
      interest: "143,887.30",
      saved: "35,720.86",
    },
    keep: {
      monthly: "1,791.08",
      duration: "164",
      interest: "93,456.92",
      saved: "86,401.24",
    },
  })
})
test("zero interest makes a cash fee a net cost, not a monthly saving", () => {
  const { result } = calculate(
    {
      ...loan,
      amount: "1200",
      months: "12",
      rate: "0",
      lump: "300",
      fee: "12,50",
    },
    "de"
  )
  expect(result?.relief).toBe("25,00")
  expect(result?.recast.saved).toBe("-12,50")
  expect(result?.keep.duration).toBe("9")
  expect(result?.keep.saved).toBe("0,00")
})
test("caps payoff in a single month and rounds half cents up", () => {
  const { result } = calculate(
    { amount: "101", rate: "6", months: "1", lump: "100", fee: "" },
    "en"
  )
  expect(result?.current.monthly).toBe("101.51")
  expect(result?.keep.monthly).toBe("1.01")
  expect(result?.recast).toEqual(result?.keep)
})
test("withholds comparisons when cents would shorten the term or cause a balloon", () => {
  for (const rate of ["25", "100"]) {
    expect(
      calculate({ ...loan, months: "600", rate, lump: "1000", fee: "" }, "en")
    ).toMatchObject({ result: null, roundingError: true })
  }
})
test("checks amount, term, rate, fee and lump sum before making a comparison", () => {
  for (const [key, raw, error] of [
    ["amount", "0", "amountError"],
    ["lump", "-1", "amountError"],
    ["amount", "1000000000001", "amountError"],
    ["amount", "20.001", "amountError"],
    ["lump", "250000", "lumpError"],
    ["fee", "−1", "feeError"],
    ["months", "1.1", "termError"],
    ["months", "0", "termError"],
    ["months", "601", "termError"],
    ["rate", "-1", "rateError"],
    ["rate", "101", "rateError"],
    ["rate", "4.00001", "rateError"],
    ["fee", "1e5", "invalid"],
    ["fee", "a", "invalid"],
    ["fee", "0".repeat(33), "invalid"],
  ] as const) {
    expect(calculate({ ...loan, [key]: raw }, "en")).toEqual({
      errors: { [key]: error },
      result: null,
    })
  }
})
test("copies the current comparison, hides invalid results and restores the example", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<MortgageRecastCalculator lang="en" messages={m} />)
  const lump = screen.getByLabelText(m.lump)
  fireEvent.change(lump, { target: { value: "250000" } })
  expect(screen.getByText(m.lumpError)).toBeDefined()
  expect(screen.queryByText("358.22")).toBeNull()
  fireEvent.change(lump, { target: { value: "50000" } })
  fireEvent.change(screen.getByLabelText(m.fee), { target: { value: "" } })
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("35,970.86"))
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("358.22")).toBeDefined()
})
test("replaces unstable estimates with a rounding explanation", () => {
  render(<MortgageRecastCalculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.months), {
    target: { value: "600" },
  })
  fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "100" } })
  expect(screen.getByText(m.roundingError)).toBeDefined()
  expect(screen.queryByText(m.comparison)).toBeNull()
})
