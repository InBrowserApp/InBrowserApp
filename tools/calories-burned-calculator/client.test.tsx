import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { estimate, speed, type Session } from "./core/energy"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const sample: Session = {
  activity: "brisk",
  weight: "80",
  unit: "kg",
  duration: "30",
  custom: "",
}
function calc(change: Partial<Session>, lang = "en") {
  return estimate({ ...sample, ...change }, lang, "kg")
}
test("distinguishes energy above rest from gross exercise calories", () => {
  expect(calc({}).result).toMatchObject({
    total: "201.6",
    rest: "42",
    active: "159.6",
  })
  expect(calc({ activity: "custom", custom: "1" }).result).toEqual({
    total: "42",
    rest: "42",
    active: "0",
    activePercent: 0,
  })
  expect(calc({ activity: "custom", custom: "1.001" }).result?.active).toBe(
    "< 0.1"
  )
  expect(calc({ activity: "yoga", duration: "12,5" }, "de").result?.total).toBe(
    "40,3"
  )
  expect(calc({ weight: "８０" }, "ja").result?.active).toBe("159.6")
  expect(calc({ duration: "๓๐" }, "th").result?.rest).toBe("42")
})
test("converts pounds once and formats pace ranges", () => {
  const value = calc({ weight: "150", unit: "lb" })
  expect(value.result?.total).toBe("171.5")
  expect(value.displayed).toBe("68.038856")
  expect(speed("cycle", "en")).toBe("< 16.1 km/h · < 10 mph")
  expect(speed("brisk", "fr")).toBe("5,6–6,3 km/h · 3,5–3,9 mph")
  expect(speed("hike", "en")).toBeUndefined()
})
test("rejects invalid inputs without validating a hidden MET field", () => {
  expect(calc({ custom: "abc" }).errors).toEqual({})
  expect(
    calc({ weight: "1e4", duration: "0", custom: "0.9", activity: "custom" })
      .errors
  ).toEqual({ weight: "invalid", duration: "positive", custom: "metRange" })
  expect(calc({ duration: "123456789" }).errors.duration).toBe("invalid")
  expect(calc({ weight: "-2" }).result).toBeUndefined()
  expect(calc({ activity: "custom" }).result).toBeUndefined()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("keeps weight precision when switching units and copies a custom workout", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  click("lb")
  expect(screen.getByLabelText(m.weight)).toHaveProperty("value", "176.36981")
  click("kg")
  expect(screen.getByLabelText(m.weight)).toHaveProperty("value", "80")
  click("lb")
  change(m.weight, "150")
  change(m.duration, "30")
  change(m.activity, "custom")
  change(m.custom, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.metRange)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  change(m.custom, "4.8")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Body weight: 150 lb")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Total during exercise: 171.5 kcal")
  )
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("159.6 kcal")
})
test("isolates values and units in right-to-left clipboard text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="ar" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206680 kg\u2069")
  )
})
test("accepts a converted weight when pasted back and offers a 10 km/h run", () => {
  const converted = calc({ weight: "1", unit: "lb" })
  expect(converted.displayed).toBe("0.45359237")
  expect(calc({ weight: converted.displayed }).result).toEqual(converted.result)
  render(<Calculator lang="en" messages={m} />)
  screen.getByRole("option", { name: /Running.*9.7–10.1 km/ })
  change(m.activity, "runTen")
  screen.getByText("9.3 MET")
  expect(screen.getByText("390.6").textContent).toBe("390.6 kcal")
})
