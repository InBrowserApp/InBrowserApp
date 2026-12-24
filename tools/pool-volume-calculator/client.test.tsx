import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Pool from "./client"
import { calculate, example } from "./core/pool"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (changes: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...changes }, lang)
test("estimates sloped and flat volumes, fill times and surface area", () => {
  expect(run().result).toMatchObject({
    liters: "48,000 L",
    cubic: "48 m³",
    time: "40 hr",
    area: "32 m²",
    average: "1.5 m",
  })
  expect(run({ deep: "", rate: "m³/h", flow: "64" }).result).toMatchObject({
    time: "30 min",
    cubic: "32 m³",
  })
  expect(run({ depth: "0" }).result?.average).toBe("1 m")
  expect(run({ depth: "1,5", deep: "" }, "de").result?.average).toBe("1,5 m")
  expect(run({ flow: "", depth: "0.0000001", deep: "" }).result?.average).toBe(
    "1E-7 m"
  )
})
test("shows an exact hour consistently for equivalent flow rates", () => {
  expect(run({ rate: "m³/h", flow: "48" }).result?.time).toBe("1 hr")
  expect(run({ rate: "L/min", flow: "800" }).result?.time).toBe("1 hr")
})
test("distinguishes curved shapes and ignores hidden inputs", () => {
  expect(
    run({ shape: "round", diameter: "4", length: "-5" }).result?.area
  ).toBe("12.5664 m²")
  expect(run({ shape: "ellipse" }).result?.area).toBe("25.1327 m²")
  expect(run({ shape: "stadium" }).result?.area).toBe("28.5664 m²")
  expect(run({ shape: "stadium", length: "4" }).result?.area).toBe("12.5664 m²")
})
test("compares US and imperial gallons with their respective flow rates", () => {
  const gallon = {
    unit: "in",
    length: "11",
    width: "7",
    depth: "3",
    deep: "",
    flow: "1",
    rate: "US gal/min",
  } as const
  expect(run(gallon).result).toMatchObject({
    us: "1",
    time: "1 min",
    liters: "3.78541 L",
  })
  expect(
    run({
      unit: "cm",
      length: "10",
      width: "10",
      depth: "45.4609",
      deep: "",
      flow: "1",
      rate: "imp gal/min",
    }).result
  ).toMatchObject({ imperial: "1", time: "1 min" })
})
test("rejects impossible dimensions and reports invalid optional flow separately", () => {
  expect(run({ shape: "stadium", width: "9" }).errors.length).toBe("short")
  expect(run({ depth: "0", deep: "" }).errors.depth).toBe("zero")
  expect(run({ depth: "-1", width: "0" }).errors).toEqual({
    depth: "shallow",
    width: "invalid",
  })
  expect(run({ depth: "3" }).errors.deep).toBe("order")
  expect(run({ width: "" }).result).toBeUndefined()
  for (const flow of ["1e3", "0", "1".repeat(21), "X"]) {
    const { result, errors } = run({ flow })
    expect(errors.flow).toBe("invalid")
    expect(result?.time).toBeUndefined()
    expect(result?.liters).toBe("48,000 L")
  }
})
test("edits, switches shape and units, clears and restores the example", () => {
  vi.stubGlobal("requestAnimationFrame", (f: () => void) => f())
  render(<Pool lang="en" messages={m} />)
  const click = (text: string) => fireEvent.click(screen.getByText(text))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(m.unit, "ft")
  edit(m.rate, "US gal/min")
  click(m.round)
  edit("Diameter (ft)", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText("Diameter (ft)"))
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("48,000 L")
})
test("copies RTL measurements and excludes missing or invalid optional values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Pool lang="he" messages={m} />)
  const input = screen.getAllByRole("textbox")
  fireEvent.change(input[3]!, { target: { value: "" } })
  fireEvent.change(input[4]!, { target: { value: "0" } })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206632,000 L · 32 m³\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(expect.not.stringContaining(m.flow))
})
