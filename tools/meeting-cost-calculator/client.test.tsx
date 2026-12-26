import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./meeting"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("compares a weekly series with a shorter schedule", () => {
  const r = run().result!
  expect(r.cost.toNumber()).toBe(360)
  expect(r.hours.toNumber()).toBe(6)
  expect(r.seriesCost?.toNumber()).toBe(17280)
  expect(r.seriesHours?.toNumber()).toBe(288)
  expect(r.newCost?.toNumber()).toBe(11520)
  expect(r.savedCost?.toNumber()).toBe(5760)
  expect(r.savedHours?.toNumber()).toBe(96)
})
test("distinguishes a blank comparison from cancellation and defaults to one session", () => {
  const single = run({ meetings: "", shorter: "" }).result!
  expect(single.seriesCost).toBeUndefined()
  expect(single.newCost).toBeUndefined()
  const canceled = run({ meetings: "1", shorter: "0" }).result!
  expect(canceled.seriesHours).toBeUndefined()
  expect(canceled.newCost?.toNumber()).toBe(0)
  expect(canceled.savedHours?.toNumber()).toBe(6)
  expect(canceled.savedCost?.toNumber()).toBe(360)
})
test("does not multiply rounded per-meeting values", () => {
  const r = run({
    people: "1",
    rate: "1.01",
    minutes: "1",
    meetings: "60",
    shorter: "0.5",
  }).result!
  expect(r.seriesCost?.toString()).toBe("1.01")
  expect(r.savedCost?.toString()).toBe("0.505")
  expect(r.savedHours?.toString()).toBe("0.5")
})
test("accepts localized numbers and retains only valid results", () => {
  expect(run({ minutes: "22,5" }, "de").result?.cost.toNumber()).toBe(180)
  expect(run({ people: "٨", rate: "٦٠" }, "ar").result?.cost.toNumber()).toBe(
    360
  )
  const bad = run({ meetings: "2.5" })
  expect(bad.errors.meetings).toBe("whole")
  expect(bad.result?.cost.toNumber()).toBe(360)
  expect(bad.result?.savedCost).toBeUndefined()
  expect(run({ shorter: "45" }).errors.shorter).toBe("range")
  expect(run({ shorter: "-2" }).result?.seriesCost?.toNumber()).toBe(17280)
  expect(run({ minutes: "0", people: "-1", rate: "1,000" }).errors).toEqual({
    minutes: "positive",
    people: "whole",
    rate: "number",
  })
  expect(run({ rate: "1".repeat(25) }).errors.rate).toBe("tooLong")
})
test("copies a comparison, removes invalid figures and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Value of time freed: 5,760")
  )
  fireEvent.change(screen.getByLabelText(m.shorter + " (" + m.optional + ")"), {
    target: { value: "70" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(screen.queryByText(m.savedCost)).toBeNull()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.not.stringContaining(m.shorter)
  )
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("5,760")).toBeDefined()
})

test("starts with one meeting and accepts short durations without a comparison", () => {
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByText("360")).toBeDefined()
  for (const minutes of ["15", "30"]) {
    fireEvent.change(screen.getByLabelText(m.minutes), {
      target: { value: minutes },
    })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.queryByText(m.seriesCost)).toBeNull()
    expect(screen.queryByText(m.comparison)).toBeNull()
  }
  expect(screen.getByText("240")).toBeDefined()
})
