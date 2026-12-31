import { afterEach, expect, test, vi } from "vitest"
import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import { blank, compare, cycles } from "./core/subscriptions"
import m from "./messages/en.json"
import Client from "./client"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("uses exact annual charges before monthly rounding", () => {
  expect(
    cycles.map(
      (cycle) =>
        compare([{ ...blank, amount: "1", cycle }], "en").result!.current.year
    )
  ).toEqual(["52.00", "26.00", "13.00", "12.00", "4.00", "2.00", "1.00"])
  const tiny = { ...blank, amount: "0.06", cycle: "yearly" as const }
  expect(compare([tiny, { ...tiny, drop: true }], "en").result).toEqual({
    current: { month: "0.01", year: "0.12" },
    savings: { month: "0.01", year: "0.06" },
    remaining: { month: "0.01", year: "0.06" },
  })
  expect(
    compare([{ ...blank, amount: "１００,５０" }], "fr").result?.current.month
  ).toBe("100,50")
  expect(compare([{ ...blank, amount: "١٢٫٥٠" }], "ar").result).toBeDefined()
  expect(
    compare(
      Array(100).fill({ ...blank, amount: "1000000000", cycle: "weekly" }),
      "en"
    ).result?.current.year
  ).toBe("5,200,000,000,000.00")
})
test("ignores unused rows but refuses to total incomplete or invalid plans", () => {
  expect(compare([blank], "en").result).toBeUndefined()
  for (const amount of ["", "1,000", "-1", "1e2", "0.001", "1000000000.01"]) {
    const r = compare(
      [
        { ...blank, amount: "1" },
        { ...blank, name: "A", amount },
      ],
      "en"
    )
    expect(r.errors.has(1)).toBe(true)
    expect(r.result).toBeUndefined()
  }
  expect(compare([{ ...blank, drop: true }], "en").errors.has(0)).toBe(true)
})
test("compares cancellation scenarios, removes rows, clears and restores the example", () => {
  vi.stubGlobal("requestAnimationFrame", (fn: () => void) => fn())
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const summary = () =>
    screen
      .getAllByRole("cell")
      .map((el) => el.querySelector("bdi")?.textContent ?? "")
  expect(summary()).toEqual([
    "",
    "38.67",
    "464.00",
    "21.67",
    "260.00",
    "17.00",
    "204.00",
  ])
  fireEvent.click(screen.getAllByRole("checkbox")[2]!)
  expect(summary()[4]).toBe("0.00")
  click("Remove Subscription 3")
  expect(summary()[2]).toBe("204.00")
  click(m.clear)
  screen.getByText(m.empty)
  const group = within(screen.getByRole("group"))
  edit(group.getByLabelText(m.name), " ")
  screen.getByText(m.empty)
  edit(group.getByLabelText(m.name), "Music")
  screen.getByRole("alert")
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(group.getByLabelText(m.amount), "8.25")
  edit(group.getByRole("combobox"), "quarterly")
  expect(summary()[2]).toBe("33.00")
  click("Remove Subscription 1")
  click(m.add)
  expect(screen.getAllByRole("group")).toHaveLength(2)
  click(m.example)
  expect(summary()[2]).toBe("464.00")
})
