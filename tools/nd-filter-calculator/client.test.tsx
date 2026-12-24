import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example, blank, type Scale } from "./core/exposure"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
function run(base: string, scale: Scale, value: string, lang = "en") {
  return calculate({ base, filters: [{ id: 1, scale, value }] }, lang)
}
test("distinguishes ten stops, ND1000 and OD 3", () => {
  expect(calculate(example, "en").result).toEqual({
    duration: "8.192 sec",
    seconds: undefined,
    total: "10",
    transmission: "0.0976563%",
    multiplier: "1,024×",
    bulb: false,
  })
  expect(run("1/125", "factor", "1000").result).toEqual(
    run("1/125", "density", "3").result
  )
  expect(run("1/125", "density", "3").result).toMatchObject({
    duration: "8 sec",
    transmission: "0.1%",
  })
  expect(run("1/8000", "stops", "0").result?.duration).toBe("0.000125 sec")
})
test("normalizes time after rounding and localizes decimal stops", () => {
  expect(run("59.9999", "stops", "0").result?.duration).toBe("1 min 0 sec")
  expect(run("3601.1234", "factor", "1").result?.duration).toBe(
    "1 hr 0 min 1.123 sec"
  )
  expect(run("0,5", "stops", "1,5", "de").result?.multiplier).toBe(
    "2,82842712×"
  )
  expect(run("١/١٢٥", "density", "٣", "ar").result).toBeDefined()
})
test("accepts pasted fractions and locale-grouped factors", () => {
  for (const slash of ["／", "⁄", "∕"])
    expect(run("1" + slash + "125", "factor", "1,000").result?.duration).toBe(
      "8 sec"
    )
  expect(run("1", "factor", "1.024", "de").result?.total).toBe("10")
  expect(run("1", "factor", "1 024", "fr").result?.total).toBe("10")
  expect(run("1", "factor", "1,000,000,000").result).toBeDefined()
  expect(run("1", "factor", "1,00").errors[1]).toBe("factorError")
})
test("rejects nonpositive times, incomplete or impossible filters", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  for (const base of ["0", "1/0", "1/1/1", "/2", "-1", "1e2", "1/-2"])
    expect(run(base, "factor", "10").errors.base).toBe("timeError")
  expect(run("1", "stops", "31").errors[1]).toBe("stopsError")
  expect(run("1", "factor", "0.5").errors[1]).toBe("factorError")
  expect(run("1", "density", "x").errors[1]).toBe("densityError")
})
test("adds a second filter, copies the stack, restores focus and clears", () => {
  vi.useFakeTimers()
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(
      screen.getByLabelText(label, { selector: "input, select" }),
      { target: { value } }
    )
  change(m.base, "1/4")
  click("ND8")
  click(m.add)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", { name: "ND filter 2" })
  )
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getAllByText("ND64")[1]!)
  expect(screen.getByText("2 min 8 sec")).toBeTruthy()
  expect(screen.getByText(m.bulb)).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Total seconds · 128")
  )
  click("Remove filter 2")
  expect(document.activeElement).toBe(screen.getByText(m.add))
  change("ND filter 1 · " + m.strength, "density")
  change("ND filter 1", "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.densityError)
  click("10 EV")
  expect(screen.getByText("256")).toBeTruthy()
  click(m.clear)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText(m.base))
  click(m.example)
  expect(screen.getByText("8.192 sec")).toBeTruthy()
})
test("isolates copied quantities in RTL languages", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20661/125\u2069")
  )
})
