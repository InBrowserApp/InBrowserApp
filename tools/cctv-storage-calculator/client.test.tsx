import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Inputs } from "./core/storage"
import m from "./messages/en.json"

const run = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)

test("calculates continuous video in decimal GB and TB", () => {
  const result = run({}).result!
  expect(result.combined.toNumber()).toBe(16)
  expect(result.daily.toNumber()).toBe(172.8)
  expect(result.required.toNumber()).toBe(5.184)
  expect(result.retention?.toNumber()).toBeCloseTo(34.722222, 6)
})

test("applies actual recording hours without reducing the simultaneous rate", () => {
  const result = run({ hours: "6", capacity: "1.296" }).result!
  expect(result.combined.toNumber()).toBe(16)
  expect(result.daily.toNumber()).toBe(43.2)
  expect(result.required.toNumber()).toBe(1.296)
  expect(result.retention?.toNumber()).toBe(30)
  expect(run({ hours: "12" }).result?.required.toNumber()).toBe(2.592)
})

test("accepts local digits and fractional hours and rates", () => {
  const result = run({ hours: "1,5", rate: "2,5", capacity: "" }, "de").result!
  expect(result.daily.toNumber()).toBe(6.75)
  expect(result.retention).toBeUndefined()
  expect(
    run({ cameras: "４", hours: "２４" }, "ja").result?.required.toNumber()
  ).toBe(5.184)
  expect(run({ cameras: "๔" }, "th").result?.combined.toNumber()).toBe(16)
})

test("distinguishes missing fields from invalid quantities", () => {
  for (const key of ["cameras", "rate", "hours", "days"]) {
    const empty = run({ [key]: "" })
    expect(empty.result).toBeUndefined()
    expect(Object.values(empty.invalid).some(Boolean)).toBe(false)
  }
  for (const input of [
    { cameras: "1.5" },
    { hours: "24.01" },
    { rate: "0" },
    { days: "oops" },
    { days: "1e2" },
    { rate: "1".repeat(13) },
    { rate: "2".repeat(21) },
  ]) {
    const bad = run(input)
    expect(bad.result).toBeUndefined()
    expect(Object.values(bad.invalid).some(Boolean)).toBe(true)
  }
})

test("an invalid drive hides only the retention estimate", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.capacity), {
    target: { value: "-1" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.getByRole("status").textContent).toContain("5.184")
  expect(screen.queryByText(m.retention)).toBeNull()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("copies local results, omits optional retention and resets invalid hours", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("34.7222"))
  fireEvent.change(screen.getByLabelText(m.capacity), { target: { value: "" } })
  expect(screen.queryByText(m.retention)).toBeNull()
  expect(screen.getByText("5.184")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.hours), { target: { value: "25" } })
  expect(screen.getByRole("alert").textContent).toBe(m.hoursError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("34.7222")).toBeTruthy()
})

test("rounds storage up and retention down at display limits", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.days), {
    target: { value: "30.000001" },
  })
  expect(screen.getByText("5.18401")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.capacity), {
    target: { value: "5.183999" },
  })
  expect(screen.getByText("29.9999")).toBeTruthy()
})
