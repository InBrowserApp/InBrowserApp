import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import {
  calculate,
  example,
  formatFeed,
  type Field,
  type Unit,
} from "./core/milling"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function solve(
  values: Partial<Record<Field, string>>,
  unit: Unit = "metric",
  lang = "en"
) {
  const input = example(lang)
  for (const field of Object.keys(values) as Field[])
    input[field] = { text: values[field]!, unit }
  return calculate(input, unit, lang)
}
test("rounds RPM down before calculating travel", () => {
  const r = solve({}).result!
  expect(r.rpm.toNumber()).toBe(3819)
  expect(r.feed.toNumber()).toBe(763.8)
  expect(r.actual.toNumber()).toBeCloseTo(119.98, 2)
  expect(r.rpmCap || r.feedCap).toBe(false)
})
test("uses the most restrictive limit and reports ties", () => {
  const values = { maxRpm: "3100", maxFeed: "600" }
  const r = solve(values).result!
  expect(r.rpm.toNumber()).toBe(3000)
  expect(r.feed.toNumber()).toBe(600)
  expect(r.actual.toNumber()).toBeCloseTo(94.24778, 5)
  expect(r.feedCap).toBe(true)
  expect(r.rpmCap).toBe(false)
  expect(solve({ ...values, maxRpm: "3000" }).result).toMatchObject({
    rpmCap: true,
    feedCap: true,
  })
  expect(solve({ ...values, maxRpm: "2800" }).result!.feed.toNumber()).toBe(560)
})
test("computes an inch cut and preserves exact feed limits across units", () => {
  const r = solve(
    { diameter: ".5", speed: "500", chip: ".003", teeth: "3", maxFeed: "27" },
    "inch"
  ).result!
  expect(r.unlimited.toNumber()).toBe(3819)
  expect(r.rpm.toNumber()).toBe(3000)
  expect(r.feed.toNumber()).toBe(27)
  expect(r.actual.toNumber()).toBeCloseTo(392.699, 3)
  const input = example("de")
  input.maxFeed = { text: "600", unit: "metric" }
  const converted = calculate(input, "inch", "de")
  expect(converted.display.diameter).toBe("0,3937007874")
  expect(converted.result!.rpm.toNumber()).toBe(3000)
  input.diameter = { text: "0,25", unit: "inch" }
  expect(calculate(input, "metric", "de").display.diameter).toBe("6,35")
})
test("recognizes local decimals, rejects invalid and infeasible cuts", () => {
  expect(
    solve(
      { chip: "０，０５", teeth: "４" },
      "metric",
      "fr"
    ).result!.feed.toNumber()
  ).toBe(763.8)
  expect(solve({ maxFeed: "0.1" }).low).toBe(true)
  expect(
    solve({
      teeth: "1.5",
      chip: "",
      diameter: "0",
      speed: "1e2",
      maxFeed: "-5",
      maxRpm: "0.9",
    }).errors
  ).toEqual({
    teeth: "integer",
    maxRpm: "integer",
    chip: "positive",
    diameter: "positive",
    speed: "positive",
    maxFeed: "positive",
  })
})
test("copies the current settings, hides stale output and restores the example", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool messages={m} lang="en" />)
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(5, "600")
  expect(screen.getByText(m.feedCap)).toBeTruthy()
  click(m.inch)
  click(m.metric)
  change(4, "2500")
  expect(screen.getByText(m.rpmCap)).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Spindle speed\t2500 RPM\nFeed rate\t500 mm/min")
  )
  await screen.findByText(m.copied)
  change(5, "0.02")
  expect(screen.queryByText(m.copied)).toBeNull()
  expect(screen.getByText(m.low)).toBeTruthy()
  change(1, "1.5")
  expect(screen.getByRole("alert").textContent).toBe(m.integer)
  expect(screen.queryByText("2500")).toBeNull()
  click(m.reset)
  expect(screen.getByText("3819")).toBeTruthy()
})

test("does not round the spindle or copied feed above the machine limit", () => {
  expect(
    solve({ maxFeed: "599.999999999999999999" }).result!.rpm.toNumber()
  ).toBe(2999)
  const input = example("en")
  input.maxFeed.text = "400"
  const { feed } = calculate(input, "inch", "en").result!
  expect(formatFeed(feed, "en")).toBe("15.74803149")
})
