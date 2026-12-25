import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import RaidCalculator from "./client"
import { calculate } from "./core/raid"
import m from "./messages/en.json"

afterEach(cleanup)

test("compares four active 8 TB drives including a four-way mirror", () => {
  const result = calculate("4", "8", "TB", "en")
  expect(result.raw).toBe(32000)
  expect(
    result.rows?.map((r) =>
      "reason" in r ? r.reason : [r.level, r.usable, r.failures]
    )
  ).toEqual([
    [0, 32000, 0],
    [1, 8000, 3],
    [5, 24000, 1],
    [6, 16000, 2],
    [10, 16000, 1],
  ])
})

test("distinguishes missing, malformed and out-of-range values", () => {
  expect(calculate(" ", "", "TB", "en")).toEqual({
    countError: false,
    sizeError: false,
  })
  for (const [count, size] of [
    ["2.5", "0"],
    ["1025", "1001"],
    ["1", "0.0001"],
    ["-2", "1e3"],
    ["abc", "999999999999999"],
  ] as const)
    expect(calculate(count, size, "TB", "en")).toEqual({
      countError: true,
      sizeError: true,
    })
  expect(calculate("1024", "1000", "TB", "en").raw).toBe(1024000000)
  expect(calculate("2", "1", "GB", "en").raw).toBe(2)
})

test("accepts localized decimal TB without rounding a whole GB", () => {
  expect(calculate("3", "1,001", "TB", "de").raw).toBe(3003)
  expect(calculate("٣", "١٫٥", "TB", "ar").raw).toBe(4500)
})

test("changes layout availability and removes stale answers on invalid input", () => {
  render(<RaidCalculator lang="en" messages={m} />)
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("24 TB")).toBeTruthy()
  fill(m.count, "2")
  for (const reason of [m.minimum3, m.minimum4, m.pairs])
    expect(screen.getByText(reason)).toBeTruthy()
  fill(m.count, "5")
  expect(screen.queryByText(m.minimum4)).toBeNull()
  expect(screen.getByText(m.pairs)).toBeTruthy()
  fill(m.size, "500")
  fill(m.unit, "GB")
  expect(screen.getByText("2 TB")).toBeTruthy()
  fill(m.size, "0.5")
  expect(screen.getByRole("alert").textContent).toBe(m.sizeError)
  expect(screen.queryByRole("table")).toBeNull()
  fill(m.size, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
})
