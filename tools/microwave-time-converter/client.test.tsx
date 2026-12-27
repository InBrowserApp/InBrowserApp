import { fireEvent, screen, render, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, type Inputs } from "./core/time"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const input = { minutes: "3", seconds: "", package: "800", oven: "1000" }
const estimate = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...input, ...changes }, lang)
test("scales by the inverse power ratio, rounding only once", () => {
  const result = estimate({}).result!
  expect(result.time).toBe("2:24")
  expect(result.chart).toHaveLength(8)
  expect(result.chart).toContainEqual({ watts: 700, time: "3:26" })
  expect(result.chart.map((row) => row.watts)).not.toContain(1000)
  expect(
    estimate({ minutes: "", seconds: "90", oven: "800" }).result?.time
  ).toBe("1:30")
  expect(
    estimate({ minutes: "1", seconds: "59", package: "500" }).result?.time
  ).toBe("1:00")
  expect(
    estimate({ minutes: "", seconds: "01", package: "300" }).result?.time
  ).toBe("0:01")
  expect(
    estimate({ minutes: "2", seconds: "60", oven: "750" }).result?.time
  ).toBe("3:12")
})
test("reads local integer digits and distinguishes incomplete input from errors", () => {
  for (const [lang, minutes] of [
    ["ar", "٣"],
    ["ja", "３"],
    ["hi", "३"],
    ["th", "๓"],
  ] as const)
    expect(estimate({ minutes }, lang).result?.time).toBe("2:24")
  for (const oven of ["0", "-2", "1e3", "1,000", "10000", "1.5"])
    expect(estimate({ oven }).errors.oven).toBe("watts")
  for (const minutes of ["-1", "1.5", "10000"])
    expect(estimate({ minutes }).errors.minutes).toBe("invalid")
  for (const changes of [{ minutes: "" }, { package: "" }, { oven: "" }])
    expect(estimate(changes)).toEqual({ errors: {}, zero: false })
  expect(estimate({ minutes: "", seconds: "0" }).zero).toBe(true)
  expect(estimate({ minutes: "0" }).zero).toBe(true)
})
test("accepts seconds alone, recovers from invalid inputs and clears results", () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const change = (key: string, value: string) =>
    fireEvent.change(container.querySelector('[name="' + key + '"]')!, {
      target: { value },
    })
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain("2:24")
  change("minutes", "")
  expect(screen.queryByRole("alert")).toBeNull()
  change("seconds", "90")
  expect(status()).toContain("1:12")
  change("oven", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.watts)
  expect(screen.queryByText(m.chart)).toBeNull()
  change("oven", "500")
  change("seconds", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  change("seconds", "90")
  expect(status()).toContain("2:24")
  fireEvent.click(screen.getByText(m.clear))
  expect(status()).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(status()).toContain("2:24")
})

test("keeps each time next to its wattage when pasted into RTL text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    expect.stringContaining("\u20663:00 @ 800 W → 2:24 @ 1000 W\u2069")
  )
})
