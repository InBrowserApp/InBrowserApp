import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Planner from "./client"
import { blank, sample, schedule, type Dish } from "./schedule"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function plan(dishes: Dish[] = sample(m), time = "18:30") {
  return schedule(time, dishes, "en", m).groups!
}
function dish(id: number, fields: Partial<Dish>) {
  return { ...blank(id), ...fields }
}
test("works backwards and keeps both actions at 18:20", () => {
  const groups = plan()
  expect([...groups.keys()]).toEqual([1040, 1055, 1090, 1100, 1110])
  expect(groups.get(1100)?.map((s) => s.action)).toEqual([
    "startRest",
    "startCook",
  ])
  expect(groups.get(1055)?.[0]).toMatchObject({
    minutes: 45,
    action: "startOven",
    dish: m.lasagna,
  })
  expect(groups.get(1110)).toEqual([])
  expect([...groups.values()].flat().some((s) => s.overlap)).toBe(false)
})
test("accepts a native time value with seconds at minute precision", () => {
  expect(plan(sample(m), "18:30:00")).toEqual(plan())
  render(<Planner lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.time), {
    target: { value: "12:30:00" },
  })
  expect(screen.getByText("11:20")).toBeDefined()
})
test("handles midnight, a full day and unnamed dishes with only one stage", () => {
  const groups = plan(
    [dish(3, { prep: "１４４０" }), blank(9), dish(12, { cook: "30" })],
    "00:10"
  )
  expect([...groups.keys()]).toEqual([-1430, -20, 10])
  expect(groups.get(-20)?.[0]?.dish).toBe("Dish 3")
  expect(plan([dish(2, { rest: "45" })], "00:45").get(0)?.[0]?.action).toBe(
    "startRest"
  )
})
test("flags nested oven use and overlapping prep but permits a handoff at the same minute", () => {
  const dishes = [
    dish(1, { name: "A", prep: "15", cook: "60", oven: true }),
    dish(2, { name: "B", prep: "30", cook: "5", rest: "40", oven: true }),
    dish(3, { name: "C", cook: "8", rest: "5", oven: true }),
    dish(4, { name: "D", cook: "15", rest: "60", oven: true }),
    dish(5, { name: "E", cook: "25" }),
  ]
  const tasks = [...plan(dishes).values()].flat()
  expect(
    tasks.filter((t) => t.overlap === "prepOverlap").map((t) => t.dish)
  ).toEqual(["A", "B"])
  expect(
    tasks.filter((t) => t.overlap === "ovenOverlap").map((t) => t.dish)
  ).toEqual(["A", "B", "C"])
})
test("never offers a partial plan with missing or invalid durations", () => {
  for (const [value, expected] of [
    ["1.5", "minutesError"],
    ["-1", "minutesError"],
    ["0", "emptyError"],
    ["1441", "longError"],
  ] as const) {
    const output = schedule(
      "18:30",
      [...sample(m), dish(8, { cook: value })],
      "en",
      m
    )
    expect(output.errors[8]?.message).toBe(expected)
    expect(output.groups).toBeUndefined()
  }
  expect(plan([blank(0)])).toBeUndefined()
  expect(plan(sample(m), "")).toBeUndefined()
})
test("updates, copies and prints the edited timeline, then restores the sample", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  vi.stubGlobal("print", vi.fn())
  const { container } = render(<Planner lang="en" messages={m} />)
  const click = (label: string) =>
    fireEvent.click(screen.getByRole("button", { name: label }))
  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(screen.getByLabelText(m.time), {
    target: { value: "00:05" },
  })
  fireEvent.change(screen.getByLabelText("Prep 1"), { target: { value: "10" } })
  expect(screen.getByText("23:55")).toBeDefined()
  expect(screen.getByText(m.previous)).toBeDefined()
  click(m.add)
  fireEvent.change(screen.getByLabelText("Cook 2"), { target: { value: "-5" } })
  expect(screen.getByText(m.minutesError)).toBeDefined()
  expect(container.querySelectorAll('[aria-invalid="true"]')).toHaveLength(1)
  expect(screen.getByLabelText("Cook 2").getAttribute("aria-invalid")).toBe(
    "true"
  )
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  click("Remove dish 2")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Day before 23:55")
  )
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  expect(document.querySelector(".tool-print-report")?.textContent).toContain(
    "23:55"
  )
  click(m.clear)
  click(m.example)
  expect(container.querySelectorAll("ol li")).toHaveLength(5)
})
