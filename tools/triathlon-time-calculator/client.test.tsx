import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import TriathlonCalculator from "./client"
import { calculate, distances, type Values } from "./core/tri"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = {
  swim: "1500",
  bike: "40",
  run: "10",
  swimPace: "2:00",
  bikeSpeed: "30",
  runPace: "5:00",
  t1: "3:00",
  t2: "2:00",
}
const metric = { swimPace: 0, bikeSpeed: 0, runPace: 0 }
function plan(values: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...values }, metric, lang)
}
test("includes both transitions and never wraps at 24 hours", () => {
  expect(plan().rows?.map((r) => r.elapsed)).toEqual([
    "0:30:00",
    "0:33:00",
    "1:53:00",
    "1:55:00",
    "2:45:00",
  ])
  expect(plan({ bikeSpeed: "1" }).rows?.at(-1)?.elapsed).toBe("41:25:00")
  expect(plan({ t1: "0:00", t2: "0:00" }).rows?.at(-1)?.elapsed).toBe("2:40:00")
})
test("rounds checkpoints from the original durations, not the displayed splits", () => {
  const rows = plan({
    swim: "750",
    swimPace: "2:01",
    bike: "1",
    bikeSpeed: "32",
    t1: "0:00",
  }).rows!
  expect(rows[0]?.split).toBe("0:15:08")
  expect(rows[2]).toEqual({
    stage: "bike",
    split: "0:01:53",
    elapsed: "0:17:00",
  })
})
test("converts imperial rates independently against metric course lengths", () => {
  const rows = calculate(
    {
      ...example,
      swim: "91.44",
      bike: "16.0934",
      bikeSpeed: "10",
      run: "1.6093",
    },
    { swimPace: 1, bikeSpeed: 1, runPace: 1 },
    "en"
  ).rows!
  expect(rows.map((r) => r.split)).toEqual([
    "0:02:00",
    "0:03:00",
    "1:00:00",
    "0:02:00",
    "0:05:00",
  ])
})
test("accepts local decimal marks and clocks and rejects invalid distances, paces and speeds", () => {
  expect(distances("middle", "de").run).toBe("21,1")
  expect(
    plan({ ...distances("middle", "de"), bikeSpeed: "30,0" }, "de").rows
  ).toBeTruthy()
  expect(
    plan({ swimPace: "２：００", runPace: "٥:٠٠", t1: "३:००", t2: "๒:๐๐" })
  ).toEqual(plan())
  for (const k of Object.keys(example))
    expect(plan({ [k]: "" })).toEqual({ errors: {}, rows: null })
  expect(
    plan({
      swim: "1e3",
      bike: "1.11111",
      run: "-1",
      swimPace: "0:00",
      bikeSpeed: "201",
      runPace: "5:60",
      t1: "100:00",
      t2: "2",
    }).errors
  ).toEqual({
    swim: "distanceError",
    bike: "distanceError",
    run: "distanceError",
    swimPace: "paceError",
    bikeSpeed: "speedError",
    runPace: "paceError",
    t1: "transitionError",
    t2: "transitionError",
  })
})
test("switches course, custom distance and pace units, then clears and resets", () => {
  render(<TriathlonCalculator lang="en" messages={m} />)
  const change = (node: HTMLElement, value: string) =>
    fireEvent.change(node, { target: { value } })
  const course = screen.getByLabelText<HTMLSelectElement>(m.course)
  const swim = screen.getByLabelText<HTMLInputElement>("Swim (m)")
  change(course, "sprint")
  expect(swim.value).toBe("750")
  change(course, "custom")
  change(swim, "91.44")
  expect(course.value).toBe("custom")
  change(screen.getByLabelText("Unit for Swim pace"), "1")
  expect(screen.getAllByRole("cell")[0]?.textContent).toBe("0:02:00")
  change(screen.getByLabelText(m.t1), "0:00")
  expect(course.value).toBe("custom")
  change(swim, "0")
  screen.getByRole("alert")
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.prompt)
  expect(document.activeElement).toBe(swim)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("status").textContent).toContain("2:45:00")
})
test("waits for a complete clock while typing and rejects oversized pastes", () => {
  render(<TriathlonCalculator lang="en" messages={m} />)
  const pace = screen.getByLabelText(m.runPace)
  fireEvent.focus(pace)
  for (const value of ["2", "2:", "2:0", "２：０"]) {
    fireEvent.change(pace, { target: { value } })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.queryByRole("table")).toBeNull()
  }
  fireEvent.blur(pace)
  expect(screen.getByRole("alert").textContent).toBe(m.paceError)
  fireEvent.focus(pace)
  fireEvent.change(pace, { target: { value: "2:60" } })
  expect(screen.getByRole("alert").textContent).toBe(m.paceError)
  expect(plan({ run: "1,00000", bikeSpeed: "30,00000" }, "de").errors).toEqual({
    run: "distanceError",
    bikeSpeed: "speedError",
  })
  const huge = "２".repeat(10000)
  expect(plan({ bike: huge, t1: huge }).errors).toEqual({
    bike: "distanceError",
    t1: "transitionError",
  })
})
test("copies a race plan with isolated clock values in RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TriathlonCalculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20662:45:00\u2069")
  )
})
