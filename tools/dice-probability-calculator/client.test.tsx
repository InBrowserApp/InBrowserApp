import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { distribution, odds, percentageFormatter } from "./dice"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("counts ordered rolls and includes the target in both tails", () => {
  const dice = distribution(2, 6)
  expect(dice.ways).toEqual([1n, 2n, 3n, 4n, 5n, 6n, 5n, 4n, 3n, 2n, 1n])
  expect(odds(dice, "٧", "ar")).toEqual({
    target: 7,
    exact: 6n,
    atLeast: 21n,
    atMost: 21n,
  })
  expect(odds(distribution(4, 6), "22", "en")?.exact).toBe(10n)
  expect(odds(dice, "0", "en")).toMatchObject({
    exact: 0n,
    atLeast: 36n,
    atMost: 0n,
  })
  expect(odds(dice, "13", "en")).toMatchObject({
    exact: 0n,
    atLeast: 0n,
    atMost: 36n,
  })
  for (const input of ["", "a", "-1", "3.4", "10000"])
    expect(odds(dice, input, "en")).toBeUndefined()
})
test("preserves very rare outcomes and exact counts for twenty percentile dice", () => {
  const dice = distribution(20, 100)
  expect(dice.ways.reduce((sum, n) => sum + n)).toBe(10n ** 40n)
  expect(dice.ways).toEqual([...dice.ways].reverse())
  const percent = percentageFormatter(dice.total, "en")
  expect(percent(1n)).toBe("< 0.01%")
  expect(percent(dice.total - 1n)).toBe("> 99.99%")
  expect(percent(0n)).toBe("0%")
  expect(percent(dice.total)).toBe("100%")
  expect(percentageFormatter(32n, "en")(1n)).toBe("3.13%")
})
test("updates the table, copies three events, validates and resets", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  function change(name: string, value: string) {
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  }
  expect(screen.getAllByRole("row")).toHaveLength(12)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByRole("button", { name: m.copied })
  expect(write).toHaveBeenCalledWith(
    "2d6\nExactly 7: 16.67% (6 / 36)\nAt least 7: 58.33% (21 / 36)\nAt most 7: 58.33% (21 / 36)"
  )
  change(m.sides, "8")
  change(m.count, "1")
  change(m.target, "8")
  screen.getByText("Exactly 8")
  expect(screen.getAllByRole("row")).toHaveLength(9)
  change(m.target, "-1")
  screen.getByText(m.invalid)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.target, "")
  expect(screen.queryByText(m.invalid)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("Exactly 7")
})
