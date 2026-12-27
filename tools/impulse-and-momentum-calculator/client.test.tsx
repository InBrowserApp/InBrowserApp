import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, initial } from "./core/impulse"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("the two approaches give the same signed impulse", () => {
  const r = calculate(example, initial, "motion", "en").result!
  expect(r.start?.toNumber()).toBe(2)
  expect(r.end?.toNumber()).toBe(-1)
  expect(r.impulse.toNumber()).toBe(-3)
  expect(r.average?.toNumber()).toBe(-100)
  expect(
    calculate(example, initial, "push", "en").result!.impulse.eq(r.impulse)
  ).toBe(true)
})
test("equal mixed velocities cancel and elapsed time is optional", () => {
  const r = calculate(
    { ...example, before: "３６", after: "10", time: "" },
    { ...initial, before: "km/h" },
    "motion",
    "en"
  ).result!
  expect(r.impulse.isZero()).toBe(true)
  expect(r.average).toBeUndefined()
  expect(
    calculate(
      { ...example, force: "−1,5" },
      { ...initial, force: "kN" },
      "push",
      "de"
    ).result!.impulse.toNumber()
  ).toBe(-45)
})
test("rejects invalid durations, masses and malformed inputs", () => {
  for (const mass of ["abc", "9".repeat(16), "1e4", "1".repeat(49)])
    expect(
      calculate({ ...example, mass }, initial, "motion", "en").errors.mass
    ).toBe("invalid")
  expect(
    calculate({ ...example, mass: "0", time: "-2" }, initial, "motion", "en")
      .errors
  ).toEqual({ mass: "positive", time: "positive" })
  expect(
    calculate({ ...example, before: "" }, initial, "motion", "en").result
  ).toBeUndefined()
  expect(
    calculate({ ...example, after: "" }, initial, "motion", "en").result
  ).toBeUndefined()
  expect(
    calculate({ ...example, force: "" }, initial, "push", "en").result
  ).toBeUndefined()
})
test.each(["en", "he"])(
  "switches input methods, resets and copies in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    const edit = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    screen.getByText((-3).toLocaleString(lang) + " N·s")
    edit(m.optional, "")
    screen.getByText(m.addTime)
    edit(m.method, "push")
    screen.getByText((-3).toLocaleString(lang) + " kg·m/s")
    edit(m.time, "")
    screen.getByText(m.empty)
    edit(m.time, "0")
    screen.getByText(m.positive)
    edit(m.timeUnit, "s")
    edit(m.time, "0.00000001")
    fireEvent.click(screen.getByText(m.reset))
    screen.getByText((-3).toLocaleString(lang) + " kg·m/s")
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]![0]).toContain("-3 N·s")
    edit(m.method, "motion")
    screen.getByText(m.addTime)
    edit(m.after, "10")
    screen.getByText("0 N·s")
  }
)

test("keeps times and units independent and distinguishes close momenta", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.timeUnit, "s")
  edit(m.optional, "2")
  expect(
    screen.getByText("-1.5 N").closest("[aria-live]")?.getAttribute("aria-live")
  ).toBe("polite")
  edit(m.method, "push")
  screen.getByText("-3 N·s")
  edit(m.method, "motion")
  screen.getByText("-1.5 N")
  edit(m.after, "10.00000001")
  screen.getByText("2.000000002 kg·m/s")
  screen.getByText("2E-9 N·s")
})
