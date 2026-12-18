import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import { parse, read, compare } from "./core/debts"
import m from "./messages/en.json"
afterEach(cleanup)

test("parses local amounts, rejects ambiguous grouping and checks rate limits", () => {
  expect(parse("١٢٫٣٤", "balance", "ar")).toBe(1234n)
  expect(parse("6,125", "rate", "de")).toBe(61250n)
  expect(parse("1.000", "rate", "de")).toBe("rateError")
  expect(parse("1.000", "rate", "en")).toBe(10000n)
  expect(parse(".5", "extra", "en")).toBe(50n)
  expect(parse("", "extra", "en")).toBe(0n)
  expect(parse("0", "rate", "en")).toBe(0n)
  expect(parse("100", "rate", "en")).toBe(1000000n)
  for (const s of ["100.01", "0.00001", "1e2", "-2"])
    expect(parse(s, "rate", "en")).toBe("rateError")
  for (const s of ["1,000", "1".repeat(33), "1000000000000", "0.001", "-1"])
    expect(parse(s, "extra", "en")).toBe("amountError")
  expect(
    read({ name: "", balance: "262.26", rate: "100", minimum: "21.85" }, "en")
      .errors.minimum
  ).toBe(2186n)
})
test("reallocates capped payments immediately and resolves equal priorities by input order", () => {
  const ds = [
    { balance: 100n, rate: 0n, minimum: 400n },
    { balance: 500n, rate: 0n, minimum: 100n },
    { balance: 500n, rate: 0n, minimum: 100n },
  ]
  const result = compare(ds, 50n)
  for (const p of [result.snowball, result.avalanche]) {
    expect(p?.accounts.map((a) => [a.first, a.last])).toEqual([
      [100n, 1],
      [450n, 2],
      [100n, 2],
    ])
  }
  expect(result.difference).toBe(0n)
})
test("reports the absolute interest gap even when cent rounding favors the lower rate", () => {
  const plan = compare(
    [
      { balance: 664n, rate: 99999n, minimum: 30n },
      { balance: 1025n, rate: 100004n, minimum: 30n },
    ],
    20n
  )
  expect(plan.snowball?.interest).toBe(175n)
  expect(plan.avalanche?.interest).toBe(177n)
  expect(plan.difference).toBe(2n)
  expect(plan.lower).toBe("snowball")
})
test("models exactly 600 payments and flags a longer term", () => {
  const d = { balance: 600n, rate: 0n, minimum: 1n }
  expect(compare([d, d], 0n).avalanche?.months).toBe(600)
  expect(compare([d, { ...d, balance: 601n }], 0n).snowball).toBeNull()
})
const setup = () => {
  render(<Client lang="en" messages={m} />)
  return screen.getAllByRole("textbox")
}
function enter(el: HTMLElement, value: string) {
  fireEvent.change(el, { target: { value } })
}
test("compares both strategies and validates edited rows", () => {
  const f = setup()
  for (const amount of ["459.43", "382.69", "76.74"])
    expect(screen.getByText(amount)).toBeTruthy()
  expect(screen.getByText("Interest saved · Avalanche")).toBeTruthy()
  enter(f[0]!, "Card\u202e A")
  expect(screen.getAllByText("Card A")).toHaveLength(2)
  enter(f[3]!, "1")
  expect(screen.getByText(/cover interest: 5.00/)).toBeTruthy()
  expect(screen.queryByText("459.43")).toBeNull()
  enter(f[3]!, "0")
  expect(screen.getByText(/positive/)).toBeTruthy()
  enter(f[8]!, "-1")
  expect(screen.getByText(m.amountError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.add))
  expect(screen.getAllByRole("textbox")).toHaveLength(13)
  fireEvent.click(screen.getByRole("button", { name: "Remove debt · Debt 3" }))
  expect(screen.getByText("76.74")).toBeTruthy()
})
test("shows the horizon instead of displaying a truncated total", () => {
  const f = setup()
  enter(f[8]!, "0")
  enter(f[3]!, "5")
  enter(f[7]!, "45")
  expect(screen.getAllByText(m.long)).toHaveLength(2)
})

test("shows a tie without crediting either method and suppresses missing-field hints on invalid extras", () => {
  const f = setup()
  enter(f[2]!, "18")
  expect(screen.getByText(m.difference)).toBeTruthy()
  enter(f[8]!, "-1")
  expect(screen.queryByText(m.empty)).toBeNull()
})
