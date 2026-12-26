import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./oee"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("balances productive minutes and the three losses against the planned window", () => {
  const r = run().result!
  expect(r.score.toString()).toBe("0.76")
  expect(r.good.toNumber()).toBe(684)
  expect(r.run.toNumber()).toBe(420)
  expect(r.availability.toNumber()).toBeCloseTo(420 / 450)
  expect(r.performance?.toNumber()).toBeCloseTo(360 / 420)
  expect(r.quality?.toNumber()).toBe(0.95)
  expect(Object.values(r.minutes).map((n) => n.toNumber())).toEqual([
    342, 30, 60, 18,
  ])
})
test("distinguishes no output from no run time", () => {
  const none = { total: "0", rejects: "0" }
  const idle = run(none).result!
  expect(idle.quality).toBeUndefined()
  expect(idle.performance?.toNumber()).toBe(0)
  expect(idle.minutes.speed.toNumber()).toBe(420)
  const stopped = run({ ...none, stop: "450" }).result!
  expect(stopped.performance).toBeUndefined()
  expect(stopped.score.toNumber()).toBe(0)
  expect(stopped.minutes.downtime.toNumber()).toBe(450)
  expect(run({ rejects: "720" }).result?.quality?.toNumber()).toBe(0)
})
test("validates cycle time before rounding at exact capacity", () => {
  const full = {
    planned: "1",
    stop: "0",
    cycle: "0.1",
    total: "600",
    rejects: "0",
  }
  expect(run(full).result?.score.toNumber()).toBe(1)
  expect(run({ ...full, cycle: "0.1000001" }).errors.cycle).toBe("tooFast")
  expect(run({ stop: "450" }).errors.stop).toBe("noRun")
  expect(run({ stop: "451" }).errors.stop).toBe("stopRange")
  expect(run({ rejects: "721" }).errors.rejects).toBe("tooMany")
})
test("accepts local decimals and rejects invalid counts and grouped numbers", () => {
  expect(
    run({ cycle: "15,5" }, "de").result?.minutes.productive.toNumber()
  ).toBe(176.7)
  expect(
    run({ total: "٧٢٠", rejects: "٣٦" }, "ar").result?.good.toNumber()
  ).toBe(684)
  expect(
    run({ planned: "0", total: "1.5", rejects: "-1", cycle: "1,000" }).errors
  ).toEqual({
    planned: "positive",
    total: "whole",
    rejects: "whole",
    cycle: "number",
  })
  expect(run({ planned: "1".repeat(25) }).errors.planned).toBe("tooLong")
  expect(run({ stop: "" })).toEqual({ errors: {} })
})
test("copies the shift results and clears stale values before restoring the sample", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Overall equipment effectiveness: 76%")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Speed losses: 60 min")
  )
  fireEvent.change(screen.getByLabelText(m.rejects), {
    target: { value: "721" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.tooMany)
  expect(screen.queryByText("76%")).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("76%")).toBeDefined()
})

test("distinguishes one reject in 30,000 from a perfect shift on screen and in copies", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  for (const [label, value] of [
    [m.planned, "500"],
    [m.stop, "0"],
    [m.cycle, "1"],
    [m.total, "30000"],
    [m.rejects, "1"],
  ] as const) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  expect(screen.getAllByText("99.997%")).toHaveLength(2)
  expect(screen.getAllByText("100%")).toHaveLength(2)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Overall equipment effectiveness: 99.997%")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Quality: 99.997%")
  )
  fireEvent.change(screen.getByLabelText(m.rejects), { target: { value: "0" } })
  expect(screen.getAllByText("100%")).toHaveLength(4)
})
