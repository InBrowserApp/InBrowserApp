import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example } from "./core/payout"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function run(dividend: string, earnings: string, lang = "en") {
  return calculate({ dividend, earnings }, lang)
}
test("uses common earnings as denominator and dividends for cover", () => {
  expect(run("1.50", "5").result).toEqual({
    amount: "3.5",
    payout: "30%",
    retention: "70%",
    cover: "3.33×",
    note: undefined,
  })
  expect(run("1.25", "1").result).toMatchObject({
    amount: "-0.25",
    payout: "125%",
    retention: "-25%",
    cover: "0.8×",
    note: "above",
  })
  expect(run("２", "2").result).toMatchObject({
    amount: "0",
    payout: "100%",
    retention: "0%",
    cover: "1×",
  })
  expect(run("1,5", "5", "de").result?.amount).toBe("3,5")
  expect(example("share", "fr").dividend).toBe("1,5")
})
test("keeps small differences visible on both sides of a full payout", () => {
  expect(run("100001", "100000").result).toMatchObject({
    payout: ">100%",
    retention: "-0.001%",
    cover: "<1×",
  })
  expect(run("99999", "100000").result).toMatchObject({
    payout: "<100%",
    retention: "0.001%",
    cover: ">1×",
  })
  expect(run("1", "100000000").result?.payout).toBe("0.000001%")
})
test("does not imply coverage on losses, zero earnings or no dividend", () => {
  expect(run("1", "−2").result).toEqual({ amount: "-3", note: "loss" })
  expect(run("1", "0").result).toEqual({ amount: "-1", note: "loss" })
  expect(run("-0", "4").result).toMatchObject({
    payout: "0%",
    retention: "100%",
    cover: undefined,
    note: "none",
  })
})
test("rejects negative dividends and invalid inputs without stale results", () => {
  expect(run("-2", "x")).toEqual({
    errors: { dividend: "negative", earnings: "invalid" },
  })
  for (const text of ["1e4", "1,000", "9".repeat(16), "1".repeat(49)])
    expect(run(text, "1").errors.dividend).toBe("invalid")
  expect(run(" ", "5").result).toBeUndefined()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("preserves the two bases and copies the shortfall explanation", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  click(m.example)
  expect(screen.getByText("3.33×")).toBeTruthy()
  click(m.total)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  const d = screen.getByLabelText(m.dividends)
  fireEvent.change(d, { target: { value: "-1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.negative)
  expect(screen.queryByText(m.empty)).toBeNull()
  fireEvent.change(d, { target: { value: "600000" } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain(m.above)
  expect(writeText.mock.calls[0]![0]).toContain("120%")
  click(m.clear)
  expect(document.activeElement).toBe(d)
  click(m.share)
  expect(screen.getByText("30%")).toBeTruthy()
})
test("copies an isolated RTL balance without undefined ratios", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  click(m.example)
  fireEvent.change(screen.getByLabelText(m.eps), { target: { value: "0" } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u2066")
  expect(writeText.mock.calls[0]![0]).not.toContain(m.cover)
})
