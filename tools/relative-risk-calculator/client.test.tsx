import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Tool from "./client"
import { compare } from "./core/risk"
import m from "./messages/en.json"

afterEach(cleanup)
const paste = (text: string) =>
  fireEvent.paste(screen.getAllByRole("textbox")[2]!, {
    clipboardData: { getData: () => text },
  })
const value = (label: string) =>
  screen.getByText(label).nextElementSibling?.textContent
it("matches SciPy log intervals for two independent samples", () => {
  const result = compare(20, 80, 10, 90)!
  expect(result).toMatchObject({
    rr: 2,
    odds: 2.25,
    difference: 10,
    riskA: 0.2,
    riskB: 0.1,
    small: false,
    intervals: {
      rr: [
        expect.closeTo(0.9865632067317821, 13),
        expect.closeTo(4.054479198804628, 13),
      ],
      odds: [
        expect.closeTo(0.9942948922815064, 13),
        expect.closeTo(5.091547828817265, 13),
      ],
    },
  })
  const reversed = compare(10, 90, 20, 80)!
  expect(reversed.difference).toBe(-10)
  expect(reversed.rr).toBe(0.5)
  expect(reversed.intervals!.odds[0]).toBeCloseTo(
    1 / result.intervals!.odds[1],
    14
  )
})
it("keeps a one-unit cross-product difference in large groups", () => {
  const n = 25_000_000
  const result = compare(n, n - 1, n + 1, n)!
  expect(result.difference).toBe(100 / ((2 * n - 1) * (2 * n + 1)))
})
it("shows ratios, intervals and group rates in the direction A over B", () => {
  render(<Tool lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(value(m.rr)).toBe("2")
  expect(value(m.odds)).toBe("2.25")
  expect(value(m.riskA)).toBe("20%")
  expect(value(m.riskB)).toBe("10%")
  expect(value(m.difference)).toBe("10")
  expect(value(m.rrInterval)).toBe("0.986563 – 4.05448")
  expect(value(m.oddsInterval)).toBe("0.994295 – 5.09155")
  paste("１ ９\n٢ ๘")
  screen.getByText(m.orientation + " " + m.small)
  expect(value(m.rr)).toBe("0.5")
  expect(value(m.difference)).toBe("-10")
  paste("1 49999999\n49999999 1")
  expect(value(m.odds)).toContain("E-16")
  expect(value(m.difference)).toBe("-99.999996")
})
it("preserves which side of 1 a ratio and its confidence limits fall on", () => {
  render(<Tool lang="en" messages={m} />)
  paste("843 787\n787 843")
  expect(value(m.rrInterval)).toMatch(/^1\.00000308/)
  paste("49999995 5\n49999985 15")
  expect(Number(value(m.rr))).toBeGreaterThan(1)
  expect(parseFloat(value(m.rrInterval)!)).toBeGreaterThan(1)
  paste("49999985 15\n49999995 5")
  expect(Number(value(m.rr))).toBeLessThan(1)
  expect(Number(value(m.rrInterval)!.split(" – ")[1])).toBeLessThan(1)
})
it("distinguishes zero, infinite and undefined ratios without adding observations", () => {
  render(<Tool lang="en" messages={m} />)
  paste("0 10\n1 2")
  screen.getByText(m.zero)
  expect(value(m.rr)).toBe("0")
  expect(value(m.rrInterval)).toBe("—")
  paste("1 2\n0 10")
  expect(value(m.odds)).toBe("∞")
  expect(value(m.rr)).toBe("∞")
  paste("0 10\n0 10")
  expect(value(m.rr)).toBe("—")
  expect(value(m.odds)).toBe("—")
  paste("3 0\n2 0")
  expect(value(m.rr)).toBe("1")
  expect(value(m.odds)).toBe("—")
  expect(value(m.oddsInterval)).toBe("—")
})
it("rejects empty groups, invalid counts and totals over 100 million", () => {
  render(<Tool lang="en" messages={m} />)
  for (const [text, issue] of [
    ["0 0\n3 4", m.margin],
    ["1 2\n0 0", m.margin],
    ["1 -1\n2 2", m.invalid],
    ["50000000 0\n1 50000000", m.limit],
  ] as const) {
    paste(text)
    expect(screen.getByRole("alert").textContent).toBe(issue)
    expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
      "disabled",
      true
    )
  }
})
