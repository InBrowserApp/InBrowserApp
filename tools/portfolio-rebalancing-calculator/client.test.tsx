import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate } from "./rebalance"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function run(entries: string[][], cash = "", lang = "en") {
  return calculate(
    entries.map(([value, target], id) => ({
      id,
      name: "",
      value: value!,
      target: target!,
    })),
    cash,
    lang
  )
}

test("allocates new cash and handles exits without changing the total", () => {
  const result = run(
    [
      ["7000", "60"],
      ["3000", "40"],
    ],
    "2000"
  ).result!
  expect(result.current).toBe(1000000n)
  expect(result.total).toBe(1200000n)
  expect(result.plan.map((p) => p.goal - p.value)).toEqual([20000n, 180000n])
  expect(
    run([
      ["5.51", "0"],
      ["0", "100"],
    ]).result!.plan.map((p) => p.goal)
  ).toEqual([0n, 551n])
})

test("distributes residual cents in descending order with stable ties and no floating-point products", () => {
  const result = run(
    [
      ["0", "33.33"],
      ["0", "33.33"],
      ["0", "33.34"],
    ],
    "0.02"
  ).result!
  expect(result.plan.map((p) => p.goal)).toEqual([1n, 0n, 1n])
  const large = run([
    ["999999999999.99", "99.99"],
    ["0", "0.01"],
  ]).result!
  expect(large.plan.map((p) => p.goal)).toEqual([99989999999999n, 10000000000n])
})

test("parses localized currencies and targets and rejects incomplete or impossible portfolios", () => {
  const expected = run(
    [
      ["1200.50", "65.5"],
      ["0", "34.5"],
    ],
    "50"
  ).result
  expect(
    run(
      [
        ["1.200,50", "65,5 %"],
        ["0", "34,5"],
      ],
      "50",
      "de"
    ).result
  ).toEqual(expected)
  expect(
    run(
      [
        ["١٢٠٠٫٥", "٦٥٫٥٪"],
        ["٠", "٣٤٫٥"],
      ],
      "٥٠",
      "ar"
    ).result
  ).toEqual(expected)
  expect(
    run(
      [
        ["１２００．５", "６５．５％"],
        ["０", "３４．５"],
      ],
      "５０",
      "ja"
    ).result
  ).toEqual(expected)
  for (const value of ["-1", "0.123", "abc", "1e4", "1000000000000"])
    expect(
      run([
        [value, "60"],
        ["1", "40"],
      ]).invalid.has("value0")
    ).toBe(true)
  expect(
    run([
      ["0", "100.01"],
      ["1", "0"],
    ]).error
  ).toBe("invalid")
  expect(
    run([
      ["", "50"],
      ["5", "50"],
    ]).error
  ).toBe("missing")
  expect(
    run([
      ["0", "50"],
      ["0", "50"],
    ]).error
  ).toBe("zero")
  expect(
    run([
      ["1", "20"],
      ["4", "79.99"],
    ]).error
  ).toBe("sumError")
})

test("edits, copies, adds and removes rows, and clears stale results", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  function fill(name: string, value: string) {
    fireEvent.change(screen.getByRole("textbox", { name }), {
      target: { value },
    })
  }
  screen.getByText("Sell 1,000.00")
  fill(m.cash, "2000")
  screen.getByText("Buy 200.00")
  fill("Holding 1 · Name", "מדד")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "מדד · \u206670% → 60%\u2069 · Target value 7,200.00 · Buy 200.00"
    )
  )
  fireEvent.click(button(m.add))
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByLabelText("Holding 3 · Name")
    )
  )
  screen.getByText(m.missing)
  expect(screen.queryByText(m.copy)).toBeNull()
  fill("Holding 3 · Current value", "0")
  fill("Holding 3 · Target (%)", "0")
  screen.getByText(m.hold)
  fireEvent.click(button("Remove holding 3"))
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByLabelText("Holding 2 · Name")
    )
  )
  fireEvent.click(button(m.clear))
  screen.getByText(m.missing)
  fireEvent.click(button(m.example))
  fill("Holding 2 · Target (%)", "30")
  screen.getByText(m.sumError)
  fill(m.cash, "-5")
  screen.getByText(m.invalid)
  fill(m.cash, "0.01")
  fill("Holding 2 · Target (%)", "40")
  fill("Holding 2 · Current value", "0")
  fill("Holding 1 · Current value", "0")
  screen.getByText("Buy 0.01")
})

test("distinguishes a slight mismatch from an exact 50/50 split", () => {
  render(<Calculator lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  change("Holding 1 · Target (%)", "50")
  change("Holding 2 · Target (%)", "50")
  change("Holding 1 · Current value", "5000.01")
  change("Holding 2 · Current value", "4999.99")
  screen.getByText("Sell 0.01")
  expect(screen.getAllByText("≈50% → 50%")).toHaveLength(2)
  change("Holding 2 · Current value", "5000.01")
  change(m.cash, "100")
  expect(screen.getAllByText("50% → 50%")).toHaveLength(2)
  expect(screen.getAllByText("Buy 50.00")).toHaveLength(2)
})
