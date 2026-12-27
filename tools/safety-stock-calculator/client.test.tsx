import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, type Inputs } from "./stock"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const sample = {
  daily: "40",
  lead: "9",
  maxDaily: "60",
  maxLead: "12",
  sdDaily: "8",
  sdLead: "",
}
function peak(change: Partial<Inputs> = {}, lang = "en") {
  return calculate({ ...sample, ...change }, "peak", 1, lang)
}
function service(change: Partial<Inputs> = {}, level = 1, lang = "en") {
  return calculate({ ...sample, ...change }, "service", level, lang)
}
test("rounds the reserve, then the trigger, without binary floating-point drift", () => {
  expect(peak().result).toEqual({
    reserve: "360",
    expected: "360",
    detail: "720",
    point: "720",
  })
  expect(
    peak({ daily: "0.14", lead: "100", maxDaily: "0.29", maxLead: "100" })
      .result
  ).toMatchObject({ reserve: "15", point: "29" })
  expect(
    peak({ daily: "0.001", lead: "0.001", maxDaily: "0.002", maxLead: "0.001" })
      .result
  ).toEqual({
    reserve: "1",
    point: "2",
    detail: "0.000002",
    expected: "0.000001",
  })
  expect(peak({ maxDaily: "40", maxLead: "9" }).result?.reserve).toBe("0")
})
test("uses one-sided service factors with fixed or variable delivery times", () => {
  expect(service().result).toEqual({
    reserve: "40",
    expected: "360",
    detail: "1.644854",
    point: "400",
  })
  expect(service({ sdLead: "1" }).result?.reserve).toBe("77")
  expect(service({ sdDaily: "0", sdLead: "1" }).result?.reserve).toBe("66")
  expect(service({ sdDaily: "0" }).result?.reserve).toBe("0")
  expect(service({}, 6).result?.reserve).toBe("75")
})
test("reads local decimals, grouped values and non-Latin digits", () => {
  expect(peak({ daily: "12,5" }, "de").result?.expected).toBe("112,5")
  expect(
    peak({ daily: "1 002", maxDaily: "1 003", lead: "1", maxLead: "1" }, "fr")
      .result?.reserve
  ).toBe("1")
  expect(service({ daily: "٤٠", sdDaily: "٨" }, 1, "ar").result).toEqual(
    service({}, 1, "ar").result
  )
  expect(peak({ lead: "๙" }, "th").result).toEqual(peak({}, "th").result)
})
test("checks active fields, maxima and nonnegative deviations", () => {
  expect(peak({ maxDaily: "30", maxLead: "8" })).toEqual({
    errors: { maxDaily: "below", maxLead: "below" },
  })
  expect(peak({ maxLead: "8" }).result).toBeUndefined()
  expect(service({ maxLead: "8" }).result).toBeDefined()
  expect(service({ sdDaily: "-1", sdLead: "?" })).toEqual({
    errors: { sdDaily: "nonnegative", sdLead: "nonnegative" },
  })
  for (const daily of ["0", "-3", "1.2222", "1000000", "2e4"])
    expect(peak({ daily }).errors.daily).toBe("positive")
  for (const key of ["daily", "lead", "maxDaily", "maxLead"])
    expect(peak({ [key]: "" }).result).toBeUndefined()
})
test("changes method without injecting hidden example inputs and copies the target and result", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.example)
  expect(screen.getAllByText("720")).toHaveLength(2)
  change(m.maxLead, "7")
  screen.getByText(m.below)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.method, "service")
  expect(screen.getByLabelText(m.daily)).toHaveProperty("value", "40")
  screen.getByText(m.prompt)
  change(m.sdDaily, "8")
  change(m.target, "6")
  screen.getByText("75")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    expect.stringContaining(
      "Target cycle service level: 99.9%\nSafety stock (units): 75"
    )
  )
  click(m.clear)
  screen.getByText(m.prompt)
  click(m.example)
  screen.getByText("75")
  change(m.method, "peak")
  expect(screen.getByLabelText(m.maxLead)).toHaveProperty("value", "7")
  click(m.clear)
  change(m.method, "service")
  expect(screen.getByLabelText(m.sdDaily)).toHaveProperty("value", "8")
  click(m.clear)
  change(m.target, "1")
  click(m.example)
  screen.getByText("400")
})

test("only visible fields determine when the example is available", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.maxLead), {
    target: { value: "11" },
  })
  fireEvent.change(screen.getByLabelText(m.method), {
    target: { value: "service" },
  })
  fireEvent.change(screen.getByLabelText(m.target), { target: { value: "6" } })
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByText("75")
})
