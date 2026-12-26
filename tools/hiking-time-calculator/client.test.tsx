import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, metric, example, type Units } from "./hike"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(
  input: Partial<typeof example> = {},
  units: Partial<Units> = {},
  lang = "en"
) {
  return calculate({ ...example, ...input }, { ...metric, ...units }, lang)
}
test("estimates a loop using cumulative ascent and includes breaks only once", () => {
  expect(run().result).toEqual({
    flat: 120,
    climb: 60,
    moving: 180,
    rest: 30,
    total: 210,
    finish: { clock: "11:30", days: 0 },
  })
  expect(run({ gain: "0", breaks: "", start: "" }).result).toMatchObject({
    total: 120,
    rest: 0,
    finish: undefined,
  })
})
test("rounds up once after converting distance and ascent", () => {
  expect(
    run(
      { distance: "5", gain: "1000", breaks: "" },
      { distance: "mi", gain: "ft" }
    ).result
  ).toMatchObject({ moving: 128, climb: 30.48 })
  expect(run({ distance: "1.01", gain: "1" }).result?.moving).toBe(13)
  expect(run({ distance: "1.1", gain: "8" }).result?.moving).toBe(14)
})
test("shows midnight and counts additional days", () => {
  expect(run({ start: "20:30" }).result?.finish).toEqual({
    clock: "00:00",
    days: 1,
  })
  expect(run({ start: "23:58", breaks: "1440" }).result?.finish).toEqual({
    clock: "02:58",
    days: 2,
  })
})
test("understands local decimal marks, digits and zero ascent", () => {
  expect(run({ distance: "2,5", gain: "0" }, {}, "de").result?.moving).toBe(30)
  expect(run({ distance: "٢٫٥", gain: "٣٠٠" }, {}, "ar").result?.moving).toBe(
    60
  )
  expect(run({ distance: "５", gain: "０" }, {}, "ja").result?.moving).toBe(60)
})
test("rejects grouping, negative gain, invalid distances and fractional break minutes", () => {
  expect(run({ distance: "1,000", gain: "-1", breaks: "3.5" }).errors).toEqual({
    distance: "number",
    gain: "nonnegative",
    breaks: "whole",
  })
  expect(run({ distance: "0" }).errors.distance).toBe("positive")
  expect(run({ distance: "999999999999999999" }).errors.distance).toBe("large")
  expect(run({ gain: "" }).result).toBeUndefined()
})
test("copies the finish, removes stale results on error, clears and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Estimated finish: 11:30")
  )
  fireEvent.change(screen.getByLabelText(m.gain), { target: { value: "-5" } })
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  expect(screen.queryByText("11:30")).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("11:30")).toBeDefined()
})

test("marks rounded components on screen and in the copied estimate", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.distance), {
    target: { value: "10.167" },
  })
  expect(screen.getByText("≈ 122 min")).toBeDefined()
  expect(screen.getByText("3 hr 3 min")).toBeDefined()
  fireEvent.change(screen.getByLabelText(m.gain), { target: { value: "0.01" } })
  expect(screen.getByText("< 0.01 min")).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Time for distance: ≈ 122 min")
  )
})
