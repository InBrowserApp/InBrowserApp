import {
  cleanup,
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, road, mtb, blank } from "./core/gears"
afterEach(cleanup)
const single = { front: "50", rear: "20", wheel: "2100", cadence: "80" }
test("calculates rollout, speed and effective diameter without intermediate rounding", () => {
  const row = calculate(single, "en", "km/h").rows![0]!
  expect(row).toMatchObject({ ratio: 2.5, rollout: 5.25, speed: 25.2 })
  expect(row.inches).toBeCloseTo(65.793, 2)
  expect(calculate(single, "en", "mph").rows![0]!.speed).toBeCloseTo(
    15.65855,
    4
  )
})
test("combines front and rear choices in gear order and preserves overlaps", () => {
  const result = calculate(
    { ...road, front: "30/60", rear: "20, 40" },
    "en",
    "km/h"
  )
  expect(result.range).toBe(4)
  expect(result.rows!.map((r) => r.ratio)).toEqual([0.75, 1.5, 1.5, 3])
  expect(calculate(mtb, "en", "km/h").range).toBeCloseTo(5.1)
  expect(
    calculate(
      { ...single, front: "٥٠", rear: "٢٠،٢١", wheel: "٢١٠٠", cadence: "٨٠" },
      "ar",
      "km/h"
    ).rows?.[1]?.speed
  ).toBe(25.2)
})
test("rejects bad or ambiguous counts, limits and incomplete data", () => {
  for (const front of ["1", "151", "30 30", "1e1", "50.3", "10 20 30 40"])
    expect(calculate({ ...road, front }, "en", "km/h").errors.front).toBe(true)
  expect(
    calculate(
      { front: "20", rear: "11-28", wheel: "2e3", cadence: "80.1" },
      "en",
      "km/h"
    ).errors
  ).toEqual({ rear: true, wheel: true, cadence: true })
  expect(calculate(blank, "en", "km/h")).toEqual({ errors: {} })
})
test("updates the chart, clears stale values and restores both examples", () => {
  render(<Client lang="en" messages={m} />)
  const table = () => within(screen.getByRole("table"))
  const edit = (k: keyof typeof single, value: string) =>
    fireEvent.change(screen.getByLabelText(m[k]), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(table().getAllByRole("row")).toHaveLength(23)
  edit("front", "５０")
  edit("rear", "１０")
  edit("wheel", "2115")
  table().getByText("57.11")
  click(m.mtb)
  expect(table().getAllByRole("row")).toHaveLength(13)
  edit("front", "4")
  screen.getByText(m.frontError)
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByRole("table")).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.front))
  screen.getByText(m.empty)
  for (const k of Object.keys(single) as (keyof typeof single)[])
    edit(k, single[k])
  expect(screen.getByText("25.2 km/h")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "mph" } })
  table().getByText("15.66")
  edit("front", "5")
  edit("rear", "150")
  edit("cadence", "1")
  table().getByText("0.0026")
  click(m.road)
  expect(table().getAllByRole("row")).toHaveLength(23)
})

test("supports full-width tooth lists and Thai cadence and wheel digits", () => {
  const result = calculate(
    { front: "５０，３４", rear: "２０", wheel: "๒๑๐๐", cadence: "๘๐" },
    "th",
    "km/h"
  )
  expect(result.rows?.map((row) => row.f)).toEqual([34, 50])
  expect(result.rows?.[1]?.speed).toBe(25.2)
})
