import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import CreditUtilizationCalculator from "./client"
import { calculate, example } from "./core/utilization"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("weights by limit and rounds a payment up to the nearest cent", () => {
  expect(calculate(example, "20", "en").total).toEqual({
    balance: 50000n,
    limit: 200000n,
    rate: 2000n,
    payment: 10000n,
  })
  expect(
    calculate([{ balance: "1,00", limit: "3,33" }], "30", "de").total?.payment
  ).toBe(1n)
  expect(
    calculate([{ balance: "１００", limit: "１，０００" }], "20", "ja").total
      ?.payment
  ).toBe(0n)
  expect(
    calculate([{ balance: "١٢", limit: "١٠" }], "100", "ar").total?.payment
  ).toBe(200n)
  expect(calculate(example, "bad", "en").targetError).toBe(true)
})

it("includes paid-off cards in the limit and rejects a zero limit", () => {
  const paidOff = { balance: "0", limit: "1500" }
  expect(calculate([example[0]!, paidOff], "20", "en").total).toMatchObject({
    balance: 40000n,
    limit: 200000n,
    payment: 0n,
  })
  expect(
    calculate([{ ...paidOff, limit: "0" }], "", "en").total
  ).toBeUndefined()
})

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const field = (label: string, i = 0) => screen.getAllByLabelText(label)[i]!
const change = (label: string, value: string, i = 0) =>
  fireEvent.change(field(label, i), { target: { value } })

it("shows each ratio, copies the combined target and discards incomplete totals", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<CreditUtilizationCalculator lang="en" messages={m} />)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("80%")).toBeTruthy()
  expect(screen.getByText("6.67%")).toBeTruthy()
  expect(screen.getByText("25%")).toBeTruthy()
  click(m.copy)
  expect(writeText.mock.calls[0]?.[0]).toContain(
    "Payment to reach target · 100.00"
  )
  change(m.target, "101")
  expect(screen.getByText(m.targetError)).toBeTruthy()
  expect(screen.queryByText(m.payment)).toBeNull()
  change(m.target, "25")
  expect(screen.getByText(m.met)).toBeTruthy()
  change(m.target, "")
  expect(screen.queryByText(m.met)).toBeNull()
  click(m.add)
  await waitFor(() => expect(document.activeElement).toBe(field(m.balance, 2)))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.balance, "-1", 2)
  change(m.limit, "0", 2)
  expect(screen.getByText(m.limitError)).toBeTruthy()
  expect(screen.getByText(m.balanceError)).toBeTruthy()
  click("Remove Card 3")
  expect(screen.getByText("25%")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  await waitFor(() => expect(document.activeElement).toBe(field(m.balance)))
})

it("distinguishes tiny positive utilization from zero and isolates RTL amounts", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<CreditUtilizationCalculator lang="he" messages={m} />)
  change(m.balance, "0")
  change(m.limit, "1000")
  expect(screen.getByRole("status").textContent).toContain("0%")
  change(m.balance, "0.01")
  click(m.copy)
  expect(writeText.mock.calls[0]?.[0]).toContain("\u2066<0.01%\u2069")
})

it("keeps the exact percentage when a balance exceeds the limit", () => {
  render(<CreditUtilizationCalculator lang="en" messages={m} />)
  change(m.balance, "999999999999.99")
  change(m.limit, "0.01")
  expect(screen.getByRole("status").textContent).toContain(
    "9,999,999,999,999,900%"
  )
  change(m.target, "100")
  expect(screen.getByText("999,999,999,999.98")).toBeTruthy()
})

it("shows when rounding hides an excess above the target or limit", () => {
  render(<CreditUtilizationCalculator lang="en" messages={m} />)
  change(m.limit, "1000")
  change(m.balance, "1000.01")
  const status = screen.getByRole("status")
  expect(status.textContent).toContain(">100%")
  change(m.balance, "300.01")
  change(m.target, "30")
  expect(status.textContent).toContain(">30%")
  const card = screen.getByRole("group", { name: "Card 1" })
  expect(within(card).getByText("30%")).toBeTruthy()
  expect(screen.getByText("0.01")).toBeTruthy()
  change(m.balance, "300")
  expect(status.textContent).not.toContain(">30%")
  expect(screen.getByText(m.met)).toBeTruthy()
})

it("rejects ambiguous zero-leading groups and grouped targets while accepting grouped limits", () => {
  for (const [lang, sep] of [
    ["en", ","],
    ["de", "."],
    ["ja", "，"],
  ] as const) {
    const limit = "1" + sep + "000"
    const card = { balance: "0" + sep + "010", limit }
    expect(calculate([card], "", lang).total).toBeUndefined()
    const result = calculate(
      [{ balance: "100", limit }],
      "0" + sep + "030",
      lang
    )
    expect(result.targetError).toBe(true)
    expect(result.total?.limit).toBe(100000n)
  }
  expect(calculate(example, "0".repeat(1000), "en").targetError).toBe(true)
})
