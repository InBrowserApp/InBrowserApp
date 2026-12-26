import { afterEach, expect, test, vi } from "vitest"
import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { Decimal } from "decimal.js"
import DopplerCalculator from "./client"
import { calculate, format, type Motion } from "./core/doppler"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const inputs = { frequency: "1000", sound: "343", source: "30", observer: "0" }
const motion: Motion = {
  source: { unit: "m/s", away: false },
  observer: { unit: "m/s", away: false },
}
test("distinguishes moving sources and listeners", () => {
  const approaching = calculate(inputs, motion, "en").result!
  expect(approaching.observed.toNumber()).toBeCloseTo(1095.84664536741, 9)
  expect(approaching.shift.toNumber()).toBeCloseTo(95.84664536741, 9)
  const receding = calculate(
    inputs,
    { ...motion, source: { unit: "m/s", away: true } },
    "en"
  ).result!
  expect(receding.observed.toNumber()).toBeCloseTo(919.571045576408, 9)
  const listener = calculate(
    { ...inputs, source: "0", observer: "30" },
    motion,
    "en"
  ).result!
  expect(listener.observed.toNumber()).toBeCloseTo((1000 * 373) / 343, 9)
  expect(listener.change.toNumber()).toBeCloseTo(30 / 343, 9)
})
test("matches velocities across units and keeps small shifts", () => {
  const follow: Motion = {
    source: { unit: "km/h", away: false },
    observer: { unit: "mph", away: true },
  }
  const { result } = calculate(
    { ...inputs, source: "160,9344", observer: "100" },
    follow,
    "de"
  )
  expect(result?.shift.toString()).toBe("0")
  expect(result?.observed.toString()).toBe("1000")
  const tiny = calculate(
    { ...inputs, source: "0.000000000000000001" },
    motion,
    "en"
  ).result!
  expect(tiny.shift.isPositive()).toBe(true)
  expect(format(tiny.shift, "en", "shift")).toMatch(/^\+2\.91545.*E-18$/)
  expect(format(new Decimal("-0"), "en", "shift")).toBe("0")
  expect(format(new Decimal("1e12"), "en", "observed")).toBe("1E12")
})
test("places percent signs according to the locale", () => {
  const change = new Decimal("-0.11638391")
  expect(format(change, "tr", "change")).toBe("-%11,638391")
  expect(format(change, "fr", "change")).toBe("-11,638391\u00a0%")
})
test("checks each subsonic limit after conversion and accepts fullwidth text", () => {
  expect(
    calculate(
      { ...inputs, source: "１２３４．８", observer: "343" },
      { ...motion, source: { unit: "km/h", away: true } },
      "en"
    ).errors
  ).toEqual({ source: "sonic", observer: "sonic" })
  const near = calculate(
    { ...inputs, source: "342.9999999999999999" },
    motion,
    "en"
  ).result!
  expect(near.observed.toString()).toBe("3.43e+21")
  const quiet = calculate(
    { ...inputs, source: "0", observer: "342.9999999999999999" },
    { ...motion, observer: { unit: "m/s", away: true } },
    "en"
  ).result!
  expect(format(quiet.change, "en", "change")).toBe("-100%")
  expect(format(quiet.observed, "en", "observed")).toBe("2.9154519E-16")
  expect(
    calculate(
      { ...inputs, source: "３０" },
      motion,
      "ja"
    ).result?.observed.toFixed(2)
  ).toBe("1095.85")
})
test("rejects negative motion, zero sound speed and malformed fields", () => {
  expect(
    calculate(
      { frequency: "1e3", sound: "0", source: "-1", observer: "oops" },
      motion,
      "en"
    ).errors
  ).toEqual({
    frequency: "positive",
    sound: "positive",
    source: "motion",
    observer: "motion",
  })
  expect(
    calculate({ ...inputs, frequency: "1".repeat(21) }, motion, "en").errors
      .frequency
  ).toBe("positive")
  for (const key of Object.keys(inputs))
    expect(calculate({ ...inputs, [key]: "" }, motion, "en")).toEqual({
      errors: {},
      result: null,
    })
})
test("updates directions, speed units, errors and reset", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<DopplerCalculator lang="en" messages={m} />)
  const status = screen.getByRole("status")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  expect(status.textContent).toContain("1095.8466 Hz")
  const source = screen.getByLabelText(/Source speed \(/)
  change(screen.getByLabelText(m.sourceDirection), "away")
  expect(status.textContent).toContain("919.57105 Hz")
  change(screen.getByLabelText("Unit for Source speed"), "km/h")
  change(source, "108")
  expect(status.textContent).toContain("919.57105 Hz")
  change(screen.getByLabelText(/Listener speed \(/), "30")
  expect(status.textContent).toContain("1000 Hz")
  change(screen.getByLabelText(m.observerDirection), "away")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Frequency shift · -160.85791 Hz")
  )
  change(source, "1234.8")
  expect(screen.getByRole("alert").textContent).toBe(m.sonic)
  change(source, "")
  expect(status.textContent).toContain(m.prompt)
  fireEvent.click(screen.getByText(m.reset))
  expect(status.textContent).toContain("1095.8466 Hz")
})
test("isolates signed values in RTL copies", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<DopplerCalculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringMatching(/\u2066\u200e?\+95\.846645 Hz\u2069/)
  )
})
