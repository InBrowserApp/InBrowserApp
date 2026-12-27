import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example, format, type Round } from "./core/equity"
import m from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)

test("distinguishes percentage points, relative dilution, and each investor cohort", () => {
  const { rows, result } = calculate(example, "en")
  expect(rows.map((r) => r.after.toNumber())).toEqual([48, 38.4])
  expect(rows.map((r) => r.issued.toNumber())).toEqual([20, 20])
  expect(result?.investors.map((v) => v.toNumber())).toEqual([16, 20])
  expect(result?.drop.toNumber()).toBe(21.6)
  expect(result?.dilution.toNumber()).toBe(36)
  expect(result?.other.toNumber()).toBe(25.6)
})
test("matches both valuation bases with local decimals and fullwidth numbers", () => {
  const pre: Round = { basis: "pre", value: "４", raise: "0,5" }
  const post: Round = { basis: "post", value: "4,5", raise: "0,5" }
  for (const round of [pre, post]) {
    const { result } = calculate({ start: "67,5", rounds: [round] }, "de")
    expect(result?.final.toNumber()).toBe(60)
    expect(result?.investors[0]?.toFixed(6)).toBe("11.111111")
  }
})
test("handles small grants and near-total dilution without rounding to zero or 100", () => {
  const { result } = calculate(
    { start: "100", rounds: [{ basis: "pre", value: "1", raise: "9999999" }] },
    "en"
  )
  expect(format(result!.final, "en")).toBe("<0.0001%")
  expect(format(result!.dilution, "en")).toBe(">99.9999%")
  expect(format(result!.other, "en")).toBe("0%")
})
test("rejects invalid ownership, amounts and post-money terms", () => {
  for (const start of ["0", "101", "-2", "1e2", "abc", "9".repeat(25)])
    expect(calculate({ ...example, start }, "en").error).toBe("invalidStart")
  const run = (value: string, raise: string) =>
    calculate({ start: "50", rounds: [{ basis: "post", value, raise }] }, "en")
  expect(run("1", "1").error).toBe("invalidPost")
  expect(run("1", "-1").field).toBe("raise0")
  expect(run("bad", "").field).toBe("value0")
  expect(run("", "1").result).toBeUndefined()
  expect(calculate({ ...example, start: "" }, "en").result).toBeUndefined()
})
test("edits, adds and removes rounds, hides stale results and copies the full scenario", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("Round 1 investors · \u206616%")
    )
    fill(4, "1")
    expect(screen.getByRole("status").textContent).toContain("43.2%")
    expect(screen.getByDisplayValue("4")).toBeTruthy()
    click(m.add)
    expect(screen.getByText(m.empty)).toBeTruthy()
    expect(screen.queryByText(m.copy)).toBeNull()
    click("Remove round 2")
    click("Remove round 2")
    click(m.post)
    fill(1, "1")
    expect(screen.getByRole("alert").textContent).toBe(m.invalidPost)
    fill(2, "0.2")
    expect(screen.getByRole("status").textContent).toContain("48%")
    click(m.clear)
    fill(0, "150")
    expect(screen.getByRole("alert").textContent).toBe(m.invalidStart)
    click(m.example)
    expect(screen.getByRole("status").textContent).toContain("38.4%")
  } finally {
    copy.mockRestore()
  }
})

test("keeps earlier stakes visible but stops at the first incomplete round", () => {
  for (const value of ["", "1", "bad"]) {
    const { rows, result } = calculate(
      {
        ...example,
        rounds: [
          example.rounds[0]!,
          { basis: "post", value, raise: "2" },
          example.rounds[1]!,
        ],
      },
      "en"
    )
    expect(rows.map((r) => r.after.toNumber())).toEqual([48])
    expect(result).toBeUndefined()
  }
})

test("rounds exact ties only after combining every round", () => {
  for (const [start, value, raise, post, next, expected] of [
    ["0.0015", "4", "1", "24", "7", "0.0009%"],
    ["0.000216", "2", "1", "36", "11", "0.0001%"],
  ] as const) {
    const { result } = calculate(
      {
        start,
        rounds: [
          { basis: "pre", value, raise },
          { basis: "post", value: post, raise: next },
        ],
      },
      "en"
    )
    expect(format(result!.final, "en")).toBe(expected)
  }
})
