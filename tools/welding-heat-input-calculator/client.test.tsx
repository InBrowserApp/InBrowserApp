import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import { calculate, type Options } from "./core/energy"
import m from "./messages/en.json"
afterEach(cleanup)
const input = {
  voltage: "24",
  current: "200",
  speed: "300",
  length: "100",
  time: "20",
  efficiency: "80",
}
const opts: Options = { timed: false, speed: "mm/min", length: "mm" }
test("computes equivalent passes and excludes inactive fields", () => {
  for (const [speed, unit] of [
    ["30", "cm/min"],
    ["5", "mm/s"],
  ] as const) {
    expect(
      calculate(
        { ...input, speed },
        { ...opts, speed: unit },
        "en"
      ).result!.net.toString()
    ).toBe("0.768")
  }
  for (const timed of [true, false]) {
    const r = calculate(
      { ...input, ...(timed ? { speed: "0" } : { time: "0" }) },
      { ...opts, timed },
      "en"
    ).result!
    expect(r.arc.toString()).toBe("0.96")
    expect(r.net.toString()).toBe("0.768")
  }
  expect(
    calculate(
      { ...input, speed: "１２，５", efficiency: "100" },
      { ...opts, speed: "in/min" },
      "de"
    )
      .result!.net.times(25.4)
      .toNumber()
  ).toBeCloseTo(23.04, 10)
  for (const speed of ["0", "-2", "1,000", "1e3", "x", "9".repeat(25)])
    expect(calculate({ ...input, speed }, opts, "en").errors.speed).toBe(
      "positive"
    )
  for (const efficiency of ["0", "100.00000000000001"])
    expect(
      calculate({ ...input, efficiency }, opts, "en").errors.efficiency
    ).toBe("percent")
})
test("switches measurements, checks units, clears and restores", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(
      screen.getByLabelText(label, {
        selector: "input:not([type=radio]),select",
      }),
      { target: { value } }
    )
  expect(screen.getByText("0.768 kJ/mm · 19.5072 kJ/in")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.timed))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.unit.replace("{field}", m.length), "in")
  change(m.length, "4")
  change(m.time, "20")
  expect(screen.getByText(/24 kJ\/in/)).toBeTruthy()
  change(m.time, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  expect(screen.queryByText(/kJ\/in/)).toBeNull()
  fireEvent.click(screen.getByRole("radio", { name: m.speed }))
  change(m.efficiency, "101")
  expect(screen.getByText(m.percent)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(/0.96 kJ\/mm/)).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.timed))
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByDisplayValue("100")).toBeTruthy()
  expect(screen.getByText(/0.96 kJ\/mm/)).toBeTruthy()
  change(m.voltage, "0.00000001")
  expect(screen.getByText(/4E-10 kJ\/mm/)).toBeTruthy()
})
test("supports Arabic decimal text", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.voltage), {
    target: { value: "٢٤.٥" },
  })
  expect(screen.getByText(/kW/)).toBeTruthy()
})
