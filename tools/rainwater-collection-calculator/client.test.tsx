import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, metric, example, type Units } from "./rain"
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
test("balances collection losses, storage and overflow against rainfall", () => {
  expect(run().result).toEqual({
    gross: "2,000 L",
    incoming: "1,600 L",
    loss: "400 L",
    tank: { stored: "1,000 L", overflow: "600 L", fill: "12.5 mm" },
    shares: { loss: 20, stored: 50, overflow: 30 },
  })
  expect(
    run({ space: "1.6", rain: "2" }, { space: "m³", rain: "cm" }).result?.tank
  ).toEqual({ stored: "1.6 m³", overflow: "0 m³", fill: "2 cm" })
})
test("converts inch rainfall over square feet to both gallon systems", () => {
  const input = { area: "1000", rain: "1", efficiency: "100", space: "500" }
  const u = { area: "ft²", rain: "in" } as const
  expect(run(input, { ...u, space: "US gal" }).result?.incoming).toBe(
    "623.38 US gal"
  )
  expect(run(input, { ...u, space: "Imp gal" }).result?.incoming).toBe(
    "519.07 Imp gal"
  )
})
test("distinguishes a full tank from no tank limit and zero rainfall", () => {
  expect(run({ space: "" }).result?.tank).toBeUndefined()
  expect(run({ space: "0" }).result?.tank).toEqual({
    stored: "0 L",
    overflow: "1,600 L",
    fill: "0 mm",
  })
  expect(run({ rain: "0" }).result).toMatchObject({
    incoming: "0 L",
    shares: { stored: 0, overflow: 0, loss: 0 },
    tank: { fill: "12.5 mm" },
  })
  expect(run({ space: "2500" }).result?.tank?.stored).toBe("1,600 L")
})
test("supports local digits and keeps a potential yield when only tank space is invalid", () => {
  expect(run({ rain: "0,5" }, {}, "de").result?.incoming).toBe("40 L")
  expect(run({ area: "１００", rain: "٢٠" }, {}, "ar").errors).toEqual({})
  expect(run({ rain: "๒๐" }, {}, "th").result?.incoming).toBe("1,600 L")
  expect(
    run({ area: "0", rain: "-1", efficiency: "100.01", space: "-1" }).errors
  ).toEqual({
    area: "positive",
    rain: "nonnegative",
    efficiency: "percent",
    space: "nonnegative",
  })
  expect(run({ efficiency: "0" }).errors.efficiency).toBe("percent")
  expect(run({ area: "" })).toEqual({ errors: {} })
  expect(run({ space: "bad" }).result).toMatchObject({
    incoming: "1,600 L",
    tank: undefined,
  })
})
test("copies a complete estimate, drops stale storage numbers and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Overflow: 600 L")
  )
  fireEvent.change(screen.getByLabelText(m.space + " (" + m.optional + ")"), {
    target: { value: "-5" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  expect(screen.queryByText(m.overflow)).toBeNull()
  expect(screen.getByText("1,600 L")).toBeDefined()
  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.example)
  expect(screen.getByText("600 L")).toBeDefined()
})

test("distinguishes grouped numbers from invalid ranges and labels the percent input", () => {
  expect(run({ area: "1,000" }).errors.area).toBe("number")
  expect(run({ space: "1.000" }, {}, "de").errors.space).toBe("number")
  render(<Calculator lang="en" messages={m} />)
  const efficiency = screen.getByLabelText(m.efficiency + " (%)")
  fireEvent.change(efficiency, { target: { value: "101" } })
  expect(screen.getByRole("alert").textContent).toBe(m.percent)
  expect(screen.queryByText(m.copy)).toBeNull()
})
