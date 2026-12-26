import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./dli"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}
test("computes lamp DLI and two independent options for reaching the target", () => {
  const r = run().result!
  expect(r.total.toString()).toBe("14.4")
  expect(r.plan?.status).toBe("either")
  expect(r.plan?.minutes).toBe(1200)
  expect(r.plan?.intensity?.toString()).toBe("312.5")
})
test("subtracts daylight once and rounds timer and PPFD upward", () => {
  const r = run({ sun: "4" }).result!
  expect(r.total.toString()).toBe("18.4")
  expect(r.plan?.minutes).toBe(934)
  expect(r.plan?.intensity?.toString()).toBe("243.06")
  expect(run({ sun: "18" }).result?.plan).toEqual({ status: "enough" })
  expect(run({ sun: "20" }).result?.plan).toEqual({ status: "enough" })
})
test("compares exact amounts at the 24 hour boundary", () => {
  expect(run({ target: "21.6" }).result?.plan?.minutes).toBe(1440)
  const plan = run({ target: "21.60001" }).result?.plan
  expect(plan?.status).toBe("limit")
  expect(plan?.minutes).toBeUndefined()
  expect(plan?.intensity?.toString()).toBe("375.01")
})
test("accepts partial hours and localized inputs without requiring a target", () => {
  expect(
    run({ hours: "12,5", target: "" }, "de").result?.total.toString()
  ).toBe("11.25")
  expect(
    run({ hours: "١٢٫٥", ppfd: "٢٥٠" }, "ar").result?.lamp.toString()
  ).toBe("11.25")
  expect(run({ hours: "２４", sun: "０" }, "ja").result?.lamp.toString()).toBe(
    "21.6"
  )
  expect(run({ target: "" }).result?.plan).toBeUndefined()
})
test("keeps the actual light total for an invalid target only", () => {
  const invalid = run({ target: "-1" })
  expect(invalid.errors.target).toBe("positive")
  expect(invalid.result?.total.toString()).toBe("14.4")
  expect(invalid.result?.plan).toBeUndefined()
  expect(
    run({ hours: "0", ppfd: "0", sun: "-1", target: "1,000" }).errors
  ).toEqual({
    hours: "range",
    ppfd: "positive",
    sun: "nonnegative",
    target: "number",
  })
  expect(run({ hours: "24.001" }).result).toBeUndefined()
  expect(run({ sun: "1".repeat(25) }).errors.sun).toBe("tooLong")
  expect(run({ hours: "" })).toEqual({ errors: {} })
})
test("copies the plan, removes stale settings after an error, clears and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("312.5 µmol"))
  fireEvent.change(screen.getByLabelText(m.hours), { target: { value: "25" } })
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(screen.queryByText(m.intensity)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("14.4")).toBeDefined()
})

test("exact targets need no adjustment, with or without sunlight", async () => {
  expect(run({ target: "14.4" }).result?.plan).toEqual({ status: "matched" })
  expect(run({ sun: "3.6" }).result?.plan).toEqual({ status: "matched" })
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.target + " (" + m.optional + ")"), {
    target: { value: "14.4" },
  })
  expect(screen.getByText(m.matched)).toBeDefined()
  expect(screen.queryByText(m.duration)).toBeNull()
  expect(screen.queryByText(m.intensity)).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Grow light PPFD: 250 µmol·m⁻²·s⁻¹\nLight hours per day: 16 h"
    )
  )
})
