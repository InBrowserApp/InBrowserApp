import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import {
  calculate,
  display,
  example,
  metric,
  blank,
  type Inputs,
  type Units,
} from "./cost"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(
  fields: Partial<Inputs> = {},
  units: Partial<Units> = {},
  lang = "en"
) {
  return calculate(
    { ...example(lang), ...fields },
    { ...metric, ...units },
    lang
  )
}
test("compares annual bills and computes the price where they meet", () => {
  const r = run().result!
  expect(display(r.charging, "en")).toBe("675.00")
  expect(display(r.gas, "en")).toBe("1,680.00")
  expect(r.difference.div(12).toString()).toBe("83.75")
  expect(display(r.threshold, "en", 4)).toBe("0.6222")
  const longer = run({ distance: "30000" }).result!
  expect(longer.threshold.eq(r.threshold)).toBe(true)
  expect(longer.difference.toNumber()).toBe(2010)
})
test("distinguishes US and imperial gallons and mixed pump prices", () => {
  const data = {
    distance: "12000",
    electric: "4",
    rate: "0.2",
    fuel: "30",
    price: "3.50",
  }
  const u = {
    distance: "mi",
    electric: "mi/kWh",
    fuel: "mpg (US)",
    price: "US gal",
  } as const
  const us = run(data, u).result!
  expect(us.charging.toNumber()).toBe(600)
  expect(us.gas.toNumber()).toBe(1400)
  expect(
    run(
      { ...data, electric: "25" },
      { ...u, electric: "kWh/100 mi" }
    ).result?.charging.toNumber()
  ).toBe(600)
  const uk = run(
    { ...data, price: "1.5" },
    { ...u, fuel: "mpg (UK)", price: "L" }
  ).result!
  expect(uk.gas.toNumber()).toBe(2727.654)
  expect(
    run(
      { ...data, price: "1.5" },
      { ...u, fuel: "mpg (UK)", price: "Imp gal" }
    ).result?.gas.toNumber()
  ).toBe(600)
})
test("handles exact ties, free energy and a higher EV bill", () => {
  const tie = run(
    { fuel: "21", electric: "3", price: "2.1", rate: "0.3" },
    { fuel: "km/L", electric: "km/kWh" }
  ).result!
  expect(tie.difference.isZero()).toBe(true)
  expect(tie.threshold.toString()).toBe("0.3")
  expect(run({ price: "0" }).result?.difference.toNumber()).toBe(-675)
  expect(run({ rate: "0" }).result?.difference.toNumber()).toBe(1680)
  expect(run({ rate: "0.8" }).result?.difference.toNumber()).toBe(-480)
})
test("parses native digits and localized decimals and rejects invalid values", () => {
  expect(
    run(
      { electric: "１８", rate: "0,25" },
      {},
      "de"
    ).result?.difference.toNumber()
  ).toBe(1005)
  expect(
    run({ distance: "١٥٠٠٠" }, {}, "ar").result?.difference.toNumber()
  ).toBe(1005)
  expect(run({ fuel: "๗" }, {}, "th").result?.difference.toNumber()).toBe(1005)
  expect(
    run({ distance: "0", fuel: "-2", price: "-1", rate: "bad", electric: "0" })
      .errors
  ).toEqual({
    distance: "positive",
    fuel: "positive",
    price: "nonnegative",
    rate: "nonnegative",
    electric: "positive",
  })
  expect(run(blank)).toEqual({ errors: {} })
})
test("copies the cheaper alternative, reacts to units, clears stale results and recovers", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("EV savings per year: 1,005.00")
  )
  change(m.rate, "0.8")
  expect(screen.getByText(m.gasLess)).toBeDefined()
  change(m.electric + " · " + m.unit, "km/kWh")
  expect(screen.getByText(m.evLess)).toBeDefined()
  change(m.rate, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.queryByText(m.prompt)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("1,005.00")).toBeDefined()
})

test("does not multiply pasted three-decimal prices by 1000 across locales", () => {
  for (const [lang, wrong, correct, annual] of [
    ["en", "0,250", "0.250", "15,000"],
    ["de", "0.250", "0,250", "15.000"],
  ] as const) {
    expect(run({ rate: wrong, price: wrong }, {}, lang).errors).toEqual({
      rate: "nonnegative",
      price: "nonnegative",
    })
    expect(
      run(
        { distance: annual, rate: correct },
        {},
        lang
      ).result?.charging.toNumber()
    ).toBe(675)
  }
})
