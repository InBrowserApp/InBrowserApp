import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, type Values } from "./core/bay"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = { prior: "1", hit: "90", falseAlarm: "5" }
function run(changes: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...changes }, lang)
}
test("counts true and false positives in different populations", () => {
  expect(run().result).toEqual({
    posterior: "15.3846%",
    positive: "5.85%",
    trueCount: "90",
    falseCount: "495",
    share: 90 / 585,
  })
  expect(run({ hit: "5" }).result).toMatchObject({
    posterior: "1%",
    positive: "5%",
  })
})
test("distinguishes impossible evidence from certainty and zero", () => {
  expect(run({ prior: "100", hit: "0" }).result).toBe("impossible")
  expect(run({ hit: "0", falseAlarm: "0" }).result).toBe("impossible")
  expect(run({ prior: "-0" }).result).toMatchObject({
    posterior: "0%",
    trueCount: "0",
  })
  expect(run({ prior: "100", hit: "100" }).result).toMatchObject({
    posterior: "100%",
    positive: "100%",
    trueCount: "10,000",
  })
})
test("preserves rare events on both sides of the interval", () => {
  expect(run({ prior: ".000001", hit: ".000001" }).result).toMatchObject({
    posterior: "<0.0001%",
    trueCount: "<0.0001",
  })
  expect(
    run({ prior: "99.999999", hit: "100", falseAlarm: "0.000001" }).result
  ).toMatchObject({
    posterior: ">99.9999%",
    positive: ">99.9999%",
    falseCount: "<0.0001",
  })
  expect(
    run({ prior: "0.000001", hit: "0.000001", falseAlarm: "0" }).result
  ).toMatchObject({ posterior: "100%", positive: "<0.0001%" })
})
test("parses decimal percentages without grouping", () => {
  expect(run({ prior: "１，５", hit: "5" }, "de").result).toMatchObject({
    posterior: "1,5 %",
  })
  expect(run({ prior: "१", falseAlarm: "५" }, "hi").result).toMatchObject({
    positive: "5.85%",
  })
  expect(run({ prior: "１％", hit: "90 ٪", falseAlarm: "%5" })).toEqual(run())
  expect(run({ prior: "1,500" }).errors).toEqual(["prior"])
})
test("validates every field and clears stale results", () => {
  expect(
    run({ prior: "101", hit: "-1", falseAlarm: ".0000001" }).errors
  ).toEqual(["prior", "hit", "falseAlarm"])
  for (const prior of ["1e1", "1".repeat(33), "bad", "%", "1%%", "%1%"])
    expect(run({ prior }).errors).toEqual(["prior"])
  for (const field of Object.keys(example))
    expect(run({ [field]: "" })).toEqual({ errors: [], result: null })
})
test("copies, explains impossible results, clears and restores", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label + " (%)"), {
      target: { value },
    })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("15.3846%"))
  change(m.prior, "101")
  screen.getByText(m.error)
  expect(screen.queryByText(m.prompt)).toBeNull()
  expect(screen.queryByText("15.3846%")).toBeNull()
  change(m.prior, "100")
  change(m.hit, "0")
  screen.getByText(m.impossible)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.prior + " (%)"))
  screen.getByText(m.prompt)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("15.3846%")
})
test("isolates copied probabilities in RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206615.3846%\u2069")
  )
})
test("rounds once when a posterior is just below a half step", () => {
  expect(
    run({ prior: "99.999991", hit: "1.580566", falseAlarm: "96.590667" }).result
  ).toMatchObject({ posterior: "99.9994%" })
})
test("keeps exact display thresholds inclusive", () => {
  for (const prior of ["0.0001", "99.9999"]) {
    expect(run({ prior, hit: "100", falseAlarm: "100" }).result).toMatchObject({
      posterior: prior + "%",
    })
  }
})
