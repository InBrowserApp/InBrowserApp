import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, type Inputs } from "./inventory"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const sample = { daily: "12.5", lead: "5", buffer: "20", position: "90" }
function run(inputs: Partial<Inputs> = {}, lang = "en") {
  return calculate({ ...sample, ...inputs }, lang)
}
test("rounds up once, reporting a gap only above the trigger", () => {
  expect(run().result).toEqual({
    point: "83",
    demand: "62.5",
    buffer: "20",
    position: "90",
    above: "7",
  })
  expect(run({ position: "−7" }).result?.position).toBe("-7")
  expect(run({ position: "－7" }).result?.position).toBe("-7")
  expect(run({ position: "−٧" }, "ar").result).toEqual(
    run({ position: "-7" }, "ar").result
  )
  expect(run({ buffer: "−7" }).errors.buffer).toBe("stockError")
  for (const position of ["83", "0", "-7"])
    expect(run({ position }).result).toMatchObject({
      position,
      above: undefined,
    })
  expect(run({ position: "", buffer: "" }).result).toMatchObject({
    point: "63",
    buffer: "0",
    position: undefined,
  })
})
test("keeps exact products at rounding boundaries and outside safe integer range", () => {
  expect(run({ daily: "0.14", lead: "100", buffer: "0" }).result?.point).toBe(
    "14"
  )
  expect(
    run({ daily: "0.0001", lead: "0.0001", buffer: "999999999999999999" })
      .result
  ).toMatchObject({ demand: "0.00000001", point: "1,000,000,000,000,000,000" })
  expect(
    run({
      daily: "999999999.9999",
      lead: "999999999.9999",
      buffer: "999999999999999999",
    }).result?.point
  ).toBe("1,999,999,999,999,800,000")
})
test("accepts localized decimals, grouping and digits", () => {
  expect(run({ daily: "12,5", position: "1 083" }, "fr").result?.above).toBe(
    "1\u202f000"
  )
  expect(run({ daily: "๑๒.๕" }, "th").result?.point).toBe("83")
  expect(run({ daily: "١٢٫٥" }, "ar").result?.point).toBe(
    (83).toLocaleString("ar")
  )
})
test("requires a positive rate and lead time with a valid reserve", () => {
  expect(run({ daily: "" })).toEqual({ errors: {} })
  expect(
    run({ lead: "0", daily: "-5", buffer: "-1", position: "2.5" })
  ).toEqual({
    errors: {
      lead: "positive",
      daily: "positive",
      buffer: "stockError",
      position: "positionError",
    },
  })
  expect(run({ buffer: "5.5" }).result).toBeUndefined()
  expect(run({ position: "?" }).result).toMatchObject({
    point: "83",
    position: undefined,
  })
  for (const daily of ["1e3", "0.00001", "1000000000", "..."])
    expect(run({ daily }).errors.daily).toBe("positive")
})
test("copies the equality warning and clears stale comparisons", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(/Inventory position/), {
      target: { value },
    })
  click(m.example)
  screen.getByText("7")
  change("83")
  screen.getByText(m.reached)
  click(m.copy)
  await screen.findByRole("button", { name: m.copied })
  expect(copy).toHaveBeenCalledWith(
    "Reorder point: 83\nDemand during lead time: 62.5\nSafety stock: 20\nInventory position: 83\n" +
      m.reached
  )
  const error = screen
    .getByLabelText(/Inventory position/)
    .parentElement!.querySelector('[aria-live="polite"]')
  change("1.1")
  expect(screen.getByText(m.positionError)).toBe(error)
  expect(screen.queryByText(m.reached)).toBeNull()
  change("")
  screen.getByText("83")
  click(m.clear)
  screen.getByText(m.prompt)
})
