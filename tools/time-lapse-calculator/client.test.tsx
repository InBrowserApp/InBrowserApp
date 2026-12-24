import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, formatPlan, modes, type Mode } from "./core/lapse"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (mode: Mode, patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, mode, lang)
test("gets the same one-hour plan from all three directions", () => {
  for (const mode of modes) {
    expect(formatPlan(run(mode).result!, "en")).toEqual({
      photos: "720",
      interval: "5 sec",
      clip: "30 sec",
      duration: "1 hr",
      last: "59 min 55 sec",
      fps: "24 fps",
      storage: "2.88 GB",
    })
  }
})
test("starts at zero, excludes the endpoint and retains a partial last interval", () => {
  const plan = run("clip", { duration: "0.2", interval: "5" }).result!
  expect(plan.photos.toString()).toBe("3")
  expect(plan.last.toString()).toBe("10")
  expect(formatPlan(plan, "en")).toMatchObject({
    clip: "0.125 sec",
    storage: "12 MB",
  })
  expect(
    run("clip", {
      duration: "0.005",
      interval: "0.1",
    }).result?.photos.toString()
  ).toBe("3")
  expect(
    run("clip", {
      duration: "0.005000001",
      interval: "0.1",
    }).result?.photos.toString()
  ).toBe("4")
  expect(formatPlan(run("clip", { duration: "0.01" }).result!, "en").last).toBe(
    "0 sec"
  )
})
test("rounds fractional frames up before computing exposure starts", () => {
  const plan = run(
    "duration",
    { clip: "10", fps: "29,97", interval: "1,5", size: "" },
    "de"
  ).result!
  expect(plan.photos.toString()).toBe("300")
  expect(plan.duration.toString()).toBe("450")
  expect(plan.last.toString()).toBe("448.5")
  expect(plan.storage).toBeUndefined()
  expect(formatPlan(plan, "de").fps).toBe("29,97 fps")
})
test("does not use hidden values or invent missing settings", () => {
  expect(
    run("interval", { duration: "", interval: "5" }).result
  ).toBeUndefined()
  expect(run("clip", { interval: "", clip: "2" }).result).toBeUndefined()
  expect(
    run("duration", { interval: "", duration: "1" }).result
  ).toBeUndefined()
  expect(run("duration", { clip: "", duration: "1" }).result).toBeUndefined()
  expect(
    run("interval", { fps: "-1", duration: "x", clip: "1e9", interval: "0" })
      .errors
  ).toEqual({ fps: true, duration: true, clip: true })
  expect(run("clip", { size: "0" }).result?.storage).toBeUndefined()
})
test("updates, copies, clears and restores the current calculation", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.solve, "clip")
  change(m.interval, "10")
  expect(screen.getByText("15 sec")).toBeTruthy()
  change(m.size, "")
  expect(screen.queryByText(m.storage)).toBeNull()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Number of photos · 360")
  )
  change(m.interval, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.duration))
  click(m.example)
  expect(screen.getByText("30 sec")).toBeTruthy()
})
test("isolates RTL summary values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068720\u2069")
  )
})
test("displayed intervals reproduce the target count without extra endpoint shots", () => {
  for (const [clip, fps, expected] of [
    ["45", "24", "3.333334"],
    ["10000001", "1", "0.000359999965"],
  ] as const) {
    const result = run("interval", { clip, fps }).result!
    expect(formatPlan(result, "en").interval).toBe(expected + " sec")
    const actual = run("clip", { interval: expected, fps }).result!
    expect(actual.photos.eq(result.photos)).toBe(true)
    expect(actual.last.eq(result.last)).toBe(true)
  }
  expect(
    formatPlan(run("clip", { interval: "1234.567891234" }).result!, "en")
      .interval
  ).toBe("1234.567891234 sec")
})
