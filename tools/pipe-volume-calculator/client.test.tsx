import {
  cleanup,
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react"
import { test, expect, afterEach, vi } from "vitest"
import { calculate, totals, initial, type Run } from "./core/volume"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (input: Partial<Run> = {}, lang = "en") =>
  calculate({ ...initial, ...input }, lang)

test("computes the bore before multiplying by length and quantity", () => {
  const main = run()
  const branches = run(
    { useWall: true, outside: "25", wall: "2,5", count: "2" },
    "de"
  )
  expect(main.result!.linear.toNumber()).toBeCloseTo(Math.PI / 10, 13)
  expect(branches.result!.inside.toNumber()).toBe(20)
  expect(branches.result!.volume.toNumber()).toBeCloseTo(2 * Math.PI, 12)
  const total = totals([main, branches])!
  expect(total.liters.toNumber()).toBeCloseTo(3 * Math.PI, 12)
  expect(total.cubic.toNumber()).toBeCloseTo((3 * Math.PI) / 1000, 14)
})
test("compares US and Imperial gallons and combines different units", () => {
  const imperial = run({
    insideUnit: "in",
    inside: "２",
    lengthUnit: "ft",
    length: "10",
  })
  const metric = run({ insideUnit: "cm", inside: "5.08", length: "3.048" })
  expect(metric.result!.liters.eq(imperial.result!.liters)).toBe(true)
  expect(imperial.result!.linear.toNumber()).toBeCloseTo(
    (Math.PI * 12) / 231,
    12
  )
  expect(imperial.result!.volume.toNumber()).toBeCloseTo(
    (Math.PI * 120) / 231,
    12
  )
  const total = totals([imperial, metric])!
  expect(total.us.toNumber()).toBeCloseTo((Math.PI * 240) / 231, 12)
  expect(total.imperial.toNumber()).toBeCloseTo(
    (Math.PI * 240 * 0.016387064) / 4.54609,
    12
  )
})
test("rejects impossible walls and quantities and withholds incomplete totals", () => {
  const wall = { useWall: true, outside: "0.3", wall: "0.15" }
  expect(run(wall).errors.wall).toBe("thick")
  expect(
    run({ ...wall, wall: "0.149999999999999999" }).result!.inside.toFixed()
  ).toBe("0.000000000000000002")
  expect(run({ count: "1.2", length: "0", inside: "-5" }).errors).toEqual({
    count: "integer",
    length: "invalid",
    inside: "invalid",
  })
  expect(run({ inside: "1e2", length: "2".repeat(21) }).errors).toEqual({
    inside: "invalid",
    length: "invalid",
  })
  expect(run({ inside: "x" }).errors.inside).toBe("invalid")
  expect(run({ count: "" }).result).toBeUndefined()
  expect(totals([run(), run({ length: "" })])).toBeUndefined()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("changes units and wall mode without losing the original bore", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  screen.getByText("0.31415927 L/m")
  fireEvent.click(screen.getByRole("checkbox"))
  edit(m.outside, "1")
  edit("Wall thickness (mm)", "0.5")
  screen.getByText(m.thick)
  expect(screen.queryByText(m.copy)).toBeNull()
  edit("Wall thickness (mm)", "0.25")
  edit(m.diameterUnit, "in")
  edit(m.lengthUnit, "ft")
  screen.getByText("0.5 in")
  screen.getByText(/US gal\/ft/)
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByDisplayValue("20")
  screen.getByDisplayValue("mm")
  edit(m.lengthUnit, "m")
  expect(screen.getAllByText("3.1415927 L")).toHaveLength(2)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Run 1\t20 mm\t10 m")
  )
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByDisplayValue("in")
  screen.getByText("0.5 in")
  click(m.add)
  const newRun = within(screen.getByRole("region", { name: "Run 2" }))
  newRun.getByDisplayValue("in")
  expect(document.activeElement).toBe(newRun.getByLabelText(m.outside))
  click(m.reset)
  screen.getByText("0.31415927 L/m")
})
test("copies the complete takeoff and recomputes after removing a run", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  click(m.add)
  screen.getByText(m.incomplete)
  const second = within(screen.getByRole("region", { name: "Run 2" }))
  for (const [label, value] of [
    [m.inside, "10"],
    [m.length, "5"],
    [m.count, "2"],
  ] as const)
    fireEvent.change(second.getByLabelText(label), { target: { value } })
  screen.getByText("3.9269908 L")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Run 2\t10 mm\t5 m\t2\t")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Liters\t3.9269908 L")
  )
  click("Remove run 1")
  expect(screen.queryByText("Run 2")).toBeNull()
  expect(screen.getAllByText("0.78539816 L")).toHaveLength(2)
})
